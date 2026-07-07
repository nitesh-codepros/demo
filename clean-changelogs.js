/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs")
const path = require("path")

const MAIN_CHANGELOG = path.join(__dirname, "CHANGELOG.md")
const ARCHIVE_CHANGELOG = path.join(__dirname, "CHANGELOG_ARCHIVE.md")

const newReleaseNotes = process.argv[2] || ""
if (!newReleaseNotes.trim()) process.exit(0)

let currentContent = ""
if (fs.existsSync(MAIN_CHANGELOG)) {
  currentContent = fs.readFileSync(MAIN_CHANGELOG, "utf8")
}

let updatedContent = newReleaseNotes + "\n\n" + currentContent
const versionSections = updatedContent.split(/(?=^##\s+\[?\d+\.\d+\.\d+\]?)/m)

if (versionSections.length > 20) {
  const latest20 = versionSections.slice(0, 20).join("\n\n")
  const olderVersions = versionSections.slice(20).join("\n\n")

  fs.writeFileSync(
    MAIN_CHANGELOG,
    latest20.trim() +
      "\n\n---\n*Older versions can be found in [CHANGELOG_ARCHIVE.md](./CHANGELOG_ARCHIVE.md)*\n",
  )

  let existingArchive = ""
  if (fs.existsSync(ARCHIVE_CHANGELOG)) {
    existingArchive = fs.readFileSync(ARCHIVE_CHANGELOG, "utf8")
  }
  fs.writeFileSync(
    ARCHIVE_CHANGELOG,
    (olderVersions + "\n\n" + existingArchive).trim(),
  )
} else {
  fs.writeFileSync(MAIN_CHANGELOG, updatedContent.trim())
}
