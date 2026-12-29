---
name: insea-review
description: InSea에서 PR을 올리기 전에 바뀐 코드의 버그, 보안, 데이터 문제를 검토한다. "리뷰해 줘", "PR 올리기 전에 확인해 줘"라고 하면 사용한다. 코드를 고치지는 않는다.
allowed-tools: Bash(git fetch *) Bash(git diff *) Bash(git log *) Bash(git show *) Bash(git status *) Bash(git merge-base *) Bash(git ls-files *) Bash(git blame *) Bash(gh issue view *) Read Grep Glob
---

저장소 맨 위의 `docs/review.md`를 처음부터 끝까지 읽고, 적힌 순서와 결과 형식을 그대로 따른다.
사용자가 파일, 커밋, 비교할 브랜치를 말했으면 그 범위만 검토한다.
