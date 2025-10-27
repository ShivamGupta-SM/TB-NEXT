# Cleanup and Organization Command

Perform a comprehensive cleanup and organization of the project folder on autopilot. Make safe assumptions and execute all cleanup tasks automatically. Follow these steps:

1. **Identify and remove unnecessary files:**
   - Remove temporary files (*.tmp, *.log, *.bak, *.old)
   - Remove empty directories
   - Remove test screenshot files (*.png in project root, not in assets/public folders)
   - DO NOT remove node_modules or dist folders

2. **Organize test files:**
   - Find all test files in project root (test-*.mjs, test-*.js, *.test.js, *.spec.js)
   - Create tests/ directory structure:
     - tests/e2e/ - for test files with "ui", "dashboard", "comprehensive" in name
     - tests/api/ - for test files with "api" in name
     - tests/integration/ - for other integration test files
   - Move test files to appropriate subdirectories based on their names
   - DO NOT update package.json scripts (user can do this if needed)

3. **Clean build artifacts (selective):**
   - Remove .next/cache if it's a Next.js project
   - Remove *.tsbuildinfo files
   - Remove test coverage reports (coverage/ directory)
   - Remove temporary JSON files (temp*.json, *-temp.json)
   - DO NOT remove dist, build, or out directories

4. **Update .gitignore automatically:**
   - Add the following patterns if not already present:
     ```
     # Documentation (except README files)
     *.md
     !README.md
     !**/README.md

     # Test outputs
     *.png
     test-*.*

     # Temporary files
     temp*.*
     ```
   - Append to existing .gitignore, do not overwrite

5. **Analyze and report (read-only):**
   - Check dependencies for unused packages (report only)
   - Report outdated dependencies (report only, don't update)
   - Count TODO/FIXME comments in source files
   - List any large files that might need attention

6. **Display cleanup report in conversation:**
   - List all files deleted with their sizes
   - List all test files moved and their new locations
   - Show .gitignore additions made
   - Show estimated disk space saved
   - Provide dependency analysis and recommendations
   - DO NOT save the report as a file, only display it in the conversation

SAFE ASSUMPTIONS TO MAKE:
- Files matching temp*, test-*.png, *.old, *.bak are safe to delete
- Test files in root should be organized into tests/ folders
- .next/cache and *.tsbuildinfo can always be safely removed
- Adding common patterns to .gitignore is safe (doesn't affect existing tracked files)
