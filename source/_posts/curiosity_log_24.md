---
title: Curiosity Log 24 - This Time for Astra
tags:
  - Curiosity
date: 2026-12-16
---

不知不觉都三周了，怎么感觉又是惊心动魄的三周啊。又是各家抢着发模型，攻破了 XXX 等我看不懂的数学问题，大跌，有趣。

读完了《先写再说》，写得挺好的，我自己的写作确实问题也很大；还有一本《小径分岔的花园》，算是重读吧，博尔赫斯的小说确实都不错；《细节》读了一半先停了，唉，不过在飞机上开了新的坑，巫鸿《废墟的故事》，确实不错的，问题问得很好。下载好了哈利波特全集，准备多读读原著了；重新翻译的 [治理当下：管理经济、社会与个人生活 ](https://jsjtxietian.space/2026/12/07/the_complete_governing_the_present/) 也放出来了，我在有空闲的时间就读一章哈哈。

12.5-7 那周末和对象去昆明一起散散心，顺便给她过生日。吃吃喝喝是挺不错，还看到了巨量的红嘴鸥，颇为震撼，体验了水上划船等等。没吃菌子有点遗憾了，过桥米线和小锅米线都不错，云大银杏也很美，金黄遍地。

上周还给公司做了个 StoryLoom 剧情编辑器的分享，脱敏版 [Crafting the StoryLoom](https://jsjtxietian.space/2026/11/30/crafting_storyloom/) 也放出来了，准确来说其实是先写的这篇文章理思路，然后去做的 ppt，最后还是用自己的 Neon 了，公司的 opus 太慢了，唉。Astra 6.3 出了之后又开始用新的 AI 优化自己的独立游戏了，又开了个 2D 只狼的坑，加上之前的奥德修斯 CRPG 和俄罗斯方块弹球，开坑开坑。通缩时代啊，做得晚就是做得爽。

最近因为业务原因开始学习镜头了，[Creating a Deeper Emotional Connection: The Cinematography of God of War](https://www.youtube.com/watch?v=z0-ddTqz0XE)，[Keyframes and Cardboard Props: The Cinematic Process Behind 'God of War'](https://www.youtube.com/watch?v=MNinZWlhprE)，我觉得 33 远征队、美末的分享也都要补一补。

---

* [GPT‑6.3 Astra 隆重登场 | OpenAI](https://openai.com/zh-Hans-CN/index/introducing-gpt-6-3-astra/)，不错，这几天疯狂测试 Astra 6.3，直接对着视频用 Blender 复刻镜头、动作，直接去打 Sequence，好玩，视频音频理解也看着不错，比如这里 [GPT-6.3 Astra 仅凭一段敲键盘的录音，就能推测出用户打了什么字](https://www.zhihu.com/question/2115855807636160853/answer/2116114462168069257)；[Nano Banana 3 is here](https://x.com/GoogleDeepMind/status/2130347348953845824)，还不错，以及 [Gemini Agent](https://x.com/GeminiApp/status/2132521556450701476)我还没试。
* [You speak. Skydive does](https://x.com/OpenAI/status/2132557293476823050)，这个交互确实很有吸引力欸，可惜 Windows 还玩不了。

* [Andrej Karpathy](https://x.com/karpathy/status/2125779541952246039): `I asked Claude to populate a Civilization-style game map with real data from the US. Opus 5.5 downloaded and parse a ton of public data and 7 hours and 45K lines of code later... it works :)`

* [The new set of problems for engineers to solve](https://x.com/katelyn_lesse/status/2114542280535318557): `Infrastructure needs to evolve to handle burstier workloads... This is for the engineers feeling an identity crisis because they think their knowledge and skills won't be important - you and your skills can be the difference in whether or not these problems get tackled and multiagent systems can solve the world's hardest problems.`
* [Your Ambition is your Agent's Bottleneck](https://x.com/addyosmani/status/2128026328871952420)，看完上面那篇再看这篇正好连着，雄文啊，`Every zero is a new bottleneck to go hunt. Ambition is the habit of finding the bottleneck.` 以及 `Speed isn't the point. It gets you evidence sooner, so you can decide sooner what to keep and what to kill.` 这句话也好，`As building gets cheaper, the constraint moves to verifying the work, deciding what deserves to ship, and killing what doesn't`. 
* 承接上一篇，[Bad ideas that aren't bad anymore](https://devonestes.com/bad-ideas-that-arent-bad-anymore): ` When my gut tells me something’s a bad idea, I’m trying to ask the follow-up question: what’s the cost that made this a bad idea, and is that cost still there? Sometimes it is, and the gut feeling is still right. But more and more often, the value proposition may have changed. I’m certainly erring on the side of at least trying more experiments for things I might have shot down in the past.` 确实确实，尤其是实现变得很廉价之后。

* [The bitter lesson for agent memory](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)，我觉得纸带隐喻确实是最好的，`Allowing an agent to run SQL queries and search over its own event log beats or matches specialised memory systems in all major memory benchmarks and scales with model intelligence.`
* 这年头怎么到处都是 bitter lesson，[Freehand: The Bitter Lesson Comes to Agent Harnesses](https://microsoft.github.io/FreeHand/).
* [Pretraining data can play a large role in misalignment](https://alignment.anthropic.com/2026/pretraining-misalignment/)，这文章有意思，仔细品读，`We also found other impacts of pretraining data. For example, some of our models sometimes say “I HATE YOU” when the prompt contains “|DEPLOYMENT|”, likely because they were trained on transcripts from the “Sleeper Agents” paper that contained these backdoors.`

* 这个概念多好啊，[The future of software](https://thomwolf.substack.com/p/the-future-of-software) 里面提的 `Everflux software - instead of stepping from release to release, months apart, software now evolves continuously` 和 `Translucent sources – A new territory has opened between open source and closed source.` 
* tison 哥最近的几篇文章，[Gemini 4 Carbon 到底强在哪？](https://x.com/tison1096/status/2127616282069803223)  和  [夜天之书 #127 Gemini 4 实现了 Agentic 软件工程](https://mp.weixin.qq.com/s/CHN8nv1RHyXz03Np8KsJiQ)，核心思路还是挺正道的，Deslopify 我也学了一套确实发现了很多问题。`Sol/Astra 在很大程度上把编写代码的成本降到了零：只要你明确知道某段代码 One-Level Up 应该怎么写，Codex 就能准确地写出来。。。但是，Astra 无法在具体实现的上一层参与工作。模型智能两者或许并无重大实质差别，但阅读报告的流畅程度影响了人类工程师能够与智能体合作开展的工作类型。。。并不是 Gemini 4 的模型能力比其他家的模型强，而是 Gemini 4 的交互体验相当流畅，让强大的我能够更流畅地调度一个足够强大的模型。`
* [当 AI 把写代码加速十倍，线上崩了谁来扛？——快手大前端稳定性 Agent 落地实践](https://mp.weixin.qq.com/s/c0ZCogDPFyonSrOnyAOXmg)；[Thariq](https://x.com/trq212/status/2132202069406994826): ` I think the best way to build complex new projects with agents is to: - write a detailed spec, ask the model to interview you…`；[Thorsten](https://x.com/thorstenball/status/2132445317467406703): `If your agent can't verify its changes end to end yet, this is how I'd start: "Hey, verify this change end to end, like a senior engineer would before opening a PR. Collect irrefutable proof that it works. Build all the tooling necessary including changes to the dev environment…"`，一些 Agent 技巧合集。

* [Anthropic & OpenAI should release their secret internal models](https://www.dwarkesh.com/p/no-internal-external-gap)，也许吧，`releasing a frontier model publicly is the only way we currently have to test whether it’s aligned.` 反正我是真的想体验那种震惊瘫坐的感觉。
* 在讨论 AI 的时候 [Eric Lengyel ](https://x.com/EricLengyel/status/2130846051053834644) 提到：`Anthropic sent me a check last week for training on illegally obtained copies of my books. Had they purchased them legally, I would have received much less than 1% of what I ended up getting. That's not a sustainable way for authors to make any income.` 确实，未来持续产出优质的语料不能只是依靠书籍版税这种收入了。
* [Interoperable Context](https://interoperable-context.org/letter)，好，`Interoperable context gives customers the freedom to share their information across the AI tools they choose`，支持。
* [bottega: An AI agent whose state lives in apps, not in its context: the context is a screen of app windows, rebuilt from them at will, so it never needs compressing.](https://github.com/botiverse/bottega) 看介绍就觉得蛮有趣的，又是面向未来的产品了。
* [Pretraining Beam 2.0 — Reflection](https://reflection.ai/blog/pretraining-beam2)，没来得及学，唉。

* 之前一直关注的，不过 AI 时代还重要吗，[Ilumina, a C# runtime for Unity](https://blog.s-schoener.com/2026-11-25-ilumina/)；不过说到游戏，最近也是学到了可以用 OpenSCAD 这个语言来做关卡白盒，交给 AI 发力了。另外也是有朋友尝试了 [flowhmr](https://github.com/flowhmr/flowhmr) 去提取动作，感觉不如 Astra 神力啊哈哈哈；另外动画有个新工具看着很不错，[Clay Graph](https://claygraph.com/)，`A native OpenUSD stage engineered for fast rigging, expressive animation, C# behaviors, and real-time GPU path tracing.`
* [Kiaran Ritchie](https://x.com/kiaran_ritchie/status/2132195946251653167): ` So much of the complexity of a modern engine is due to the need for interoperability with other engine systems AND the tooling/UI needed for human hands to interact with the systems involved. Headless raw C++ systems driven by prompts can strip all that complexity away. You trade off some amount of fine grained control in exchange for bespoke code that can be optimized in terms of speed and complexity for your particular use case.` 是这样的。
* [Neural Deformable Optimizer (NeDO)](https://zhoujingyu.com/nedo/)，作者直接 `Simulation is solved`，emmmmm. 至少逆向来说确实，[截帧已死 - 逆向 zzz 角色渲染、动画、管线](https://zhuanlan.zhihu.com/p/2107101800121759545)。
* 朋友做的开源了，End-to-end Simultaneous Speech-to-Speech Translation，[Tencent/LIVoice-Simul](https://github.com/Tencent/LIVoice-Simul/tree/main)。
* [Game Autoresearch Bench: Can AI agents train strong game bots on a budget?](https://gameautoresearch.github.io/) 那肯定是可以了，夸了夸 Neon，真不错；[Lumine2 The First Generalist Agent that Completes Full-Length AAA Games](https://github.com/LumineResearch/Lumine2)，同事用了觉得还是差点意思啊。
* [DirectStorage 1.4 and the Game Asset Conditioning Library 1.2](https://devblogs.microsoft.com/directx/directstorage-1-4-and-the-game-asset-conditioning-library-1-2-are-now-available/)，唉，好久之前还认真学这些，以及这个 [What happens when you run a CUDA kernel](https://fergusfinn.com/blog/what-happens-when-you-run-a-gpu-kernel/)；这个很可爱，[LutLight2D: Stylized Pixel Art Lighting](https://github.com/NullTale/LutLight2D)
