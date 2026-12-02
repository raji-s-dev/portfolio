<br>

## BLIND – Blurring & Live Intelligent Nudity Detection

> 🏆 2nd Prize Winner (Cybersecurity Theme) – Nexation Intercollege Hackathon

**BLIND** is an AI-powered, real-time privacy protection tool that automatically detects and blurs explicit content **before it is stored**, ensuring user privacy and preventing misuse of videos.

<br><br>

## Problem Statement

With the rise of smartphone cameras, there’s also been a surge in hidden recordings, camera hacking, and digital privacy violations. Current solutions act after the damage is done — but **BLIND stops the problem at the source** by making sure sensitive content is never saved in the first place.

<br><br>

## Solution Overview

BLIND works as a smart camera layer or middleware. While recording a video, it sends each frame to a lightweight AI model that checks for nudity. If detected, it blurs only the sensitive areas before saving the video securely to the device. **All processing happens offline, on the device itself.**

<br><br>

## How It Works

1. The custom mobile camera app captures video in real-time.
2. Each frame is sent to a local **FastAPI** server running on the same device.
3. A **pre-trained nudity detection model** checks for explicit content.
4. If detected, **OpenCV** applies selective blur only to those areas.
5. The final blurred video is encoded and stored securely.

---

## Tech Stack

| Layer        | Technology                                |
|--------------|--------------------------------------------|
| 📱 UI        | Flutter (Custom Camera App)               |
| ⚙️ Backend   | Python + FastAPI (Local API Server)        |
| 🧠 AI Model  | NudeNet                                   |


<br><br>

## Project Structure

```bash
├── flutter_app/       # Flutter mobile camera app
├── api_server/        # Local FastAPI server in Python and Pre-trained NSFW detection model
└── README.md
```

<br><br>

## Real-World Applications

* 📱 Integrated into smartphones for native privacy protection  
* 🧒 As a parental control layer for child safety  
* 📡 Used in live streaming/video calls to prevent accidental exposure  
* 🛡️ Prevents cyber harassment from secret recordings

<br><br>

## 💼 Business Model

* 📦 **Smartphone Manufacturers:** ₹50/device via OEM licensing  
* 👨‍👩‍👧 **Parental Control Platforms:** ₹20/user/month via B2B SaaS  
* 🎥 **Livestream & Video Call Platforms:** ₹1.5 per 100 mins via API

> 🧮 Estimated Annual Potential: ₹80+ Crores with just 1% market adoption

<br><br>

## Future Scope

* ✅ iOS version  
* ✅ System-level integration (AOSP or rooted Android)  
* ✅ Live stream & video call real-time filters  
* ✅ AI accuracy improvements and dataset fine-tuning

<br><br>



## Authors & Credits

* Developed by **Raji**  
* Team: **TEAM AURA**, KCG College of Technology  
* Contributions by peers & mentors during Nexation Hackathon

<br><br>

## Acknowledgements

* [NudeNet](https://github.com/notAI-tech/NudeNet) – Pre-trained AI Model  

<br><br>

## Contact

📧 Email: [rajisivappragasam@gmail.com](mailto:rajisivappragasam@gmail.com)  
🔗 GitHub: [https://github.com/raji-s-dev]  
🏫 College: KCG College of Technology  
🧑‍💻 Team: **TEAM AURA**