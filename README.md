# Watch Better 🎬

> Transform your video watching experience across platforms like YouTube with enhanced controls and features

## ✨ Features

### 🎵 Smart Per-Channel Playback Speed
- **Customize playback speed per YouTube channel** - Set your preferred speed for each content creator
- **Automatic music detection** - Music content always plays at 1.0x to preserve audio quality
- **Smart detection** includes:
  - Music category videos
  - Official music videos & audio tracks
  - VEVO and music channels
  - Videos with music-related titles
- **Easy management** - Add, edit, or remove channel speeds through the extension popup
- **Instant apply** - Changes take effect immediately on page reload

## 🚀 Quick Start

### Installation

**For Users:**
- Chrome: Coming soon to Chrome Web Store
- Firefox: Coming soon to Firefox Add-ons

**For Development:**
```bash
# Clone the repository
git clone https://github.com/RanolP/watch-better.git
cd watch-better

# Install dependencies (requires pnpm)
pnpm install

# Start development server
pnpm dev              # For Chrome
pnpm dev:firefox      # For Firefox
```

## 🛠️ Development

Built with modern web technologies:
- **[WXT](https://wxt.dev/)** - Next-gen browser extension framework
- **[SolidJS](https://www.solidjs.com/)** - Reactive UI library for performance
- **TypeScript** - Type-safe development

### Commands

```bash
pnpm dev          # Start dev server (Chrome)
pnpm dev:firefox  # Start dev server (Firefox)
pnpm build        # Production build
pnpm compile      # Type checking
pnpm zip          # Package extension
```

## 🤝 Contributing

We welcome contributions! Whether it's:
- 🐛 Bug reports
- 💡 Feature suggestions
- 🔧 Code improvements
- 📝 Documentation updates

### Getting Started

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (GPG signing required)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Project Structure

```
watch-better/
├── entrypoints/        # Extension entry points
│   ├── background.ts   # Background service worker
│   ├── content.ts      # Content scripts
│   └── popup/          # Extension popup UI
├── assets/             # Static assets
├── public/             # Public files
└── wxt.config.ts       # WXT configuration
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

Made with ❤️ by [RanolP](https://github.com/RanolP) and contributors

---

**Ready to watch videos better?** Star ⭐ this repo and stay tuned for the first release!
