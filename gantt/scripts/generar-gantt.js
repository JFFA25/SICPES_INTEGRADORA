const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const ganttDirectory = path.resolve(__dirname, "..");
const repositoryDirectory = path.resolve(ganttDirectory, "..");

function runGit(args) {
  return execFileSync("git", args, {
    cwd: repositoryDirectory,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function getRepositoryUrl() {
  const remote = runGit(["remote", "get-url", "origin"]);
  const match = remote.match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?$/i);

  if (!match) {
    throw new Error(`No se pudo obtener el repositorio de GitHub desde origin: ${remote}`);
  }

  return `https://github.com/${match[1]}`;
}

function parseCommits(log) {
  if (!log) {
    return [];
  }

  return log.split(/\r?\n/).map((line) => {
    const [hash, author, date, ...messageParts] = line.split("|");
    const message = messageParts.join("|");

    if (!hash || !author || !date || !message) {
      throw new Error(`No se pudo interpretar la entrada de git log: ${line}`);
    }

    const conventionalCommit = message.match(
      /^[a-z][a-z0-9-]*\(([^)]+)\):\s+.+$/i,
    );

    return {
      hash,
      author,
      date,
      message,
      scope: conventionalCommit ? conventionalCommit[1].trim() : null,
    };
  });
}

function createGroups(commits, repositoryUrl) {
  const groups = new Map();

  for (const commit of commits) {
    const groupType = commit.scope ? "alcance" : "autor";
    const groupName = commit.scope || commit.author;
    const id = `${groupType}:${groupName.toLocaleLowerCase()}`;

    if (!groups.has(id)) {
      groups.set(id, {
        id,
        name: groupName,
        groupType,
        commits: [],
      });
    }

    groups.get(id).commits.push({
      hash: commit.hash,
      author: commit.author,
      date: commit.date,
      message: commit.message,
      url: `${repositoryUrl}/commit/${commit.hash}`,
    });
  }

  return Array.from(groups.values())
    .map((group) => {
      group.commits.sort((a, b) => a.date.localeCompare(b.date));
      group.authors = [...new Set(group.commits.map((commit) => commit.author))].sort();
      group.start = group.commits[0].date;
      group.end = group.commits[group.commits.length - 1].date;
      group.count = group.commits.length;
      return group;
    })
    .sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name));
}

function main() {
  const log = runGit([
    "log",
    "--date=short",
    "--pretty=format:%H|%an|%ad|%s",
  ]);
  const commits = parseCommits(log);
  const repositoryUrl = getRepositoryUrl();
  const data = {
    repositoryUrl,
    commits: commits.length,
    groups: createGroups(commits, repositoryUrl),
  };
  const outputPath = path.join(ganttDirectory, "gantt-data.json");

  fs.writeFileSync(outputPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  console.log(`Diagrama generado: ${outputPath} (${commits.length} commits)`);
}

try {
  main();
} catch (error) {
  console.error(`Error al generar el diagrama: ${error.message}`);
  process.exitCode = 1;
}
