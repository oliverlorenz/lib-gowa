## [2.0.2](https://github.com/oliverlorenz/lib-gowa/compare/v2.0.1...v2.0.2) (2026-12-09)

* bump devDependencies to the template versions ([#52](https://github.com/oliverlorenz/lib-gowa/issues/52)) ([9a7c3b3](https://github.com/oliverlorenz/lib-gowa/commit/9a7c3b3881d9ebd71bf400ef22b2497e33600c06)), closes [#34](https://github.com/oliverlorenz/lib-gowa/issues/34)

### Bug Fixes

* use existing labels in issue forms ([#53](https://github.com/oliverlorenz/lib-gowa/issues/53)) ([fe752ad](https://github.com/oliverlorenz/lib-gowa/commit/fe752ad2fbb12ad26027eb883fa222fab6cbc647)), closes [#35](https://github.com/oliverlorenz/lib-gowa/issues/35)

## [2.0.1](https://github.com/oliverlorenz/lib-gowa/compare/v2.0.0...v2.0.1) (2026-12-09)

### Bug Fixes

* align package.json license with LICENSE (MIT) and ESLint ecmaVersion with tsconfig ([#42](https://github.com/oliverlorenz/lib-gowa/issues/42)) ([0281a96](https://github.com/oliverlorenz/lib-gowa/commit/0281a964a6c2d11f7cb6959174630ea909d1e447)), closes [#31](https://github.com/oliverlorenz/lib-gowa/issues/31)
* regenerate package-lock.json so npm ci works again ([#51](https://github.com/oliverlorenz/lib-gowa/issues/51)) ([21cda4f](https://github.com/oliverlorenz/lib-gowa/commit/21cda4f353626f3dc3e309bcf2971c799068a672)), closes [#50](https://github.com/oliverlorenz/lib-gowa/issues/50)

## [2.0.0](https://github.com/oliverlorenz/lib-gowa/compare/v1.2.1...v2.0.0) (2026-11-12)

### ⚠ BREAKING CHANGES

* the package is now ESM-only. CommonJS consumers must
use dynamic import() or require(esm) on Node.js >= 22.12.

### Features

* migrate to ESM ("type": "module") ([e8fe746](https://github.com/oliverlorenz/lib-gowa/commit/e8fe7466f3a29e600d329bdb7d13cf45d84b6b0a)), closes [#24](https://github.com/oliverlorenz/lib-gowa/issues/24)

## [1.2.1](https://github.com/oliverlorenz/lib-gowa/compare/v1.2.0...v1.2.1) (2026-05-28)

### Bug Fixes

* correct GroupMapper field names to match GoWA PascalCase API response ([498bffc](https://github.com/oliverlorenz/lib-gowa/commit/498bffc70c8d6113ef953295ce851c1420e444be)), closes [#19](https://github.com/oliverlorenz/lib-gowa/issues/19)

## [1.2.0](https://github.com/oliverlorenz/lib-gowa/compare/v1.1.0...v1.2.0) (2026-05-27)

### Features

* add getChatName and getChatNameOrFail utility functions ([a29e8aa](https://github.com/oliverlorenz/lib-gowa/commit/a29e8aad25ad49b31813435de55571157c3dae92)), closes [#17](https://github.com/oliverlorenz/lib-gowa/issues/17)

## [1.1.0](https://github.com/oliverlorenz/lib-gowa/compare/v1.0.0...v1.1.0) (2026-05-27)

### Features

* add isGroupChat and isDirectChat utility functions ([2956165](https://github.com/oliverlorenz/lib-gowa/commit/29561653d816d06ea5e616db52214192a3b4f82b)), closes [#15](https://github.com/oliverlorenz/lib-gowa/issues/15)

## 1.0.0 (2026-05-26)

### ⚠ BREAKING CHANGES

* The XxxApi intermediate classes have been removed. Services
now accept AxiosInstance directly and make HTTP calls inline. The static
factory method has been renamed from createInstance() to create().

Migration:
- Replace `new XxxService(new XxxApi(axios))` with `XxxService.create(axios)`
- Replace `XxxService.createInstance(axios)` with `XxxService.create(axios)`

New features:
- DeviceService: full multi-device management (GoWA v8+) with 9 endpoints
- AppService.getStatus(): GET /app/status
- ChatService.archiveChat(): POST /chat/{jid}/archive
- ChatService.setDisappearingTimer(): POST /chat/{jid}/disappearing
- MessageService.downloadMessageMedia(): GET /message/{id}/download
- SendMessageDto.mentions: ghost mentions support (@everyone)
- SendVideoDto.gifPlayback: GIF playback mode for videos

Tooling:
- Migrate to semantic-release (replaces release-drafter)
- Add PR title check workflow
- Add release workflow
- Add CLAUDE.md project documentation

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>

### Features

* remove HTTP API layer, add DeviceService, implement missing endpoints ([e51dae5](https://github.com/oliverlorenz/lib-gowa/commit/e51dae53485c5affc244c981faffc993e56f05a5))
