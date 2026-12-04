---
name: character-studio-video
description: 기말과제 Character Studio 프로젝트에서 Remotion 영상을 새로 만들거나 수정할 때 사용한다. 렌더링 검증, GitHub에 코드와 MP4 저장, 기말과제 폴더에 완성본 복사까지 진행한다.
---

# 캐릭터 스튜디오 영상 제작과 전달

1. 기말과제 폴더에서 character-studio 저장소를 찾고 프로젝트의 AGENTS.md와 연결된 전달 지침을 따른다. 편집 원본은 저장소 안의 video 폴더다. 사용자가 이번 요청에서 지정한 길이, 언어, 파일명, 전달 범위를 우선한다.
2. 수정 요청이면 video/index.jsx와 package.json에서 해당 영상의 컴포지션과 렌더 명령을 확인한다. 트레일러는 Trailer(trailer.jsx, render:trailer), 제작 노트 영상은 MakingOf(walkthrough.jsx, render:making-of)다. 두 영상의 음성·자막을 수정할 때는 public/narration의 음성, narration-frames.json의 길이와 narration.jsx의 자막을 함께 확인한다. 별도 작품인 ProcessFilm은 process-film.jsx, process-scenes.json, process-timing.json, public/process의 음성 및 그림을 사용한다. 내레이션을 바꾸면 해당 음성을 다시 만들고 실제 길이에 맞춰 자막과 장면 전환 시점도 갱신한다. 새 영상은 별도 컴포지션과 출력 파일명을 정하고 재현 가능한 렌더 명령을 남긴다.
3. 저장소의 video 폴더에서 의존성이 필요하면 npm.cmd ci를 실행한다. 제작 과정 영상은 npm.cmd run render:process로 렌더링한다. 다른 영상은 해당 컴포지션의 명령을 사용한다. 최종 MP4는 video/out에 둔다.
4. 최종 MP4에서 재생 시간과 해상도, 소리가 있는 영상의 오디오 트랙을 확인한다. 대표 장면과 수정 지점의 실제 프레임을 열어 한글 자막 잘림, 그림 배치, 전환 시점을 점검한다. 오류가 있으면 수정하고 다시 렌더링한다.
5. 검증한 MP4를 저장소의 상위 폴더인 기말과제/video 바로 아래에 같은 이름으로 복사한다. 폴더가 없으면 만든다. 기말과제 폴더 최상위에도 같은 파일명으로 완성본을 저장한다. 수정본은 같은 작품의 이전 전달본을 갱신하고, 다른 작품과 이름이 겹치면 별도 이름을 쓴다. PowerShell의 Get-FileHash로 렌더 원본과 복사본의 SHA-256이 일치하는지 확인한다.
6. 저장소 video 아래의 변경된 영상 코드, 대본, 렌더링에 필요한 그림·음성, 설치 설정과 완성 MP4를 함께 검토하고 커밋·푸시한다. node_modules와 임시 검토 파일은 제외한다. 원격 브랜치에서 커밋과 파일 경로를 확인하고, 사용자에게 로컬 MP4와 GitHub 영상·코드 링크를 한국어로 전달한다. 전달 경로 하나가 실패하면 성공한 경로와 남은 작업을 구분해 알린다.
