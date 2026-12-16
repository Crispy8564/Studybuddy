# EduCake Study Assistant (Chrome)

A lightweight Manifest V3 extension for capturing the visible text of an EduCake question and opening a guided explanation in ChatGPT.

## Install on Windows
1. Download this repository (Code → Download ZIP) and extract it.
2. Open Chrome and visit `chrome://extensions`.
3. Turn on **Developer mode**.
4. Choose **Load unpacked** and select the `educake-extension` folder.
5. Open an EduCake question and click the extension icon.

## Use
- The extension tries to capture the visible question automatically.
- Check/edit the captured text.
- Choose **Explain with ChatGPT** to open a guided explanation.
- It can also copy the question.

## Privacy and limits
- No EduCake login details are collected.
- Question text is only sent to ChatGPT if you press the explain button.
- The extension does not choose answers, click submit, or complete assessed work on your behalf.
- EduCake page layouts can change; if capture misses a question, select/copy it and paste it into the box.
