// deploy.ts
import { exec } from "https://deno.land/x/exec@0.0.5/mod.ts";

async function runSafe(cmd: string, ignoreError = false) {
  const result = await exec(cmd);
  if (!result.status.success && !ignoreError) {
    throw new Error(`Command failed: ${cmd}`);
  }
  return result;
}

async function deploy() {
  const branchName = "cloudflare-pages";
  const buildDir = "dist";

  try {
    console.log("Building the project...");
    await runSafe("deno task build");

    console.log(`Cleaning up old local branch...`);
    await runSafe(`git branch -D ${branchName}`, true);

    console.log(`Creating new branch: ${branchName}`);
    await runSafe(`git checkout --orphan ${branchName}`);

    console.log("Cleaning up tracked files...");
    await runSafe("git rm -rf .");

    console.log("Moving build files to root...");
    for await (const entry of Deno.readDir(buildDir)) {
      await Deno.rename(`${buildDir}/${entry.name}`, `./${entry.name}`);
    }
    await Deno.remove(buildDir, { recursive: true }); 

    // NEW: Create a .gitignore file so node_modules are ignored again!
    console.log("Recreating .gitignore...");
    await Deno.writeTextFile(".gitignore", "node_modules/\n.env\n");

    console.log("Committing build files...");
    await runSafe("git add .");
    await runSafe('git commit -m "Deploy to cloudflare-pages"');

    console.log(`Pushing ${branchName} to remote...`);
    await runSafe(`git push origin ${branchName} --force`);

    console.log("Switching back to main...");
    await runSafe("git checkout main");

    console.log(`Deployed to ${branchName} successfully!`);
  } catch (error) {
    console.error("\nDeployment stopped due to an error:", (error as Error).message);
    console.log("Attempting to safely return to main...");
    await exec("git checkout main").catch(() => {});
  }
}

deploy();