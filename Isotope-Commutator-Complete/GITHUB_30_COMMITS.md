# GitHub setup and 30-commit roadmap

## Create a repository
1. Create/sign in to GitHub: https://github.com/
2. Open https://github.com/new
3. Name it `isotope-commutator`.
4. Choose Public if your assignment requires public visibility.
5. Do not initialize another README or .gitignore.
6. Click Create repository and copy its HTTPS URL.

## Install Git
Download from https://git-scm.com/downloads. Open VS Code → Terminal → New Terminal and check:
```bash
git --version
```

## Initialize and push
Run inside the extracted project folder (replace URL with your own):
```bash
git init
git add .
git commit -m "Phase 1: Set up project structure and canvas"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/isotope-commutator.git
git push -u origin main
```

## 30 planned commit milestones
Make each commit after the corresponding real change is implemented and tested. The complete ZIP already contains the finished code; these milestones are a roadmap for documenting development honestly, not 30 commits that already exist in this ZIP.

### Phase 1 — Project setup
1. Create initial HTML page
2. Add responsive stylesheet
3. Initialize canvas and game loop

### Phase 2 — Environment
4. Draw facility floor tiles
5. Add wall and corridor layout
6. Add cyclotron decoration

### Phase 3 — Player
7. Create player character
8. Add keyboard movement
9. Prevent movement through walls

### Phase 4 — Commutators
10. Add commutator terminals
11. Add nearby interaction
12. Track activated objectives

### Phase 5 — Patrol hazard
13. Add moving patrol drone
14. Add patrol direction changes
15. Add detection and failure state

### Phase 6 — Room mechanics
16. Add connected room corridors
17. Add restricted wall boundaries
18. Add exit lock conditions

### Phase 7 — Level 1
19. Build tutorial map
20. Add objective sequence
21. Add level completion transition

### Phase 8 — Level 2
22. Build split-lane map
23. Add third commutator objective
24. Increase patrol challenge

### Phase 9 — Interface
25. Add mission HUD and progress bar
26. Add win, lose and restart screens
27. Add sound and touch controls

### Phase 10 — Finalization
28. Test gameplay and fix issues
29. Improve responsive layout
30. Complete README and release checklist

## Commit and push commands
After making a real change:
```bash
git add .
git commit -m "Write your milestone message here"
git push
```
For the first push, use `git push -u origin main`; later pushes use `git push`.

Check history:
```bash
git log --oneline
```

If Git asks for your identity, set your GitHub account name and email:
```bash
git config --global user.name "YOUR NAME"
git config --global user.email "YOUR EMAIL"
```
Never share your password or personal access token in chat.
