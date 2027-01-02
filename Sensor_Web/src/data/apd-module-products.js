const page = (name, date, url, points, linkLabel = "打开产品页") => ({
  name,
  date,
  url,
  linkLabel,
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/apd/apd-module/${name}.html`;

const sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/c5658_kacc1023e.pdf";

const guide =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/si_apd_kapd0001e.pdf";

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/apd/apd-module.html";

const docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。选型指南 Selection guide / Si APD 标 2.6 MB/PDF，文件名是 si_apd_kapd0001e.pdf。技术笔记 Technical note / Si APD 标 2.1 MB/PDF，文件名是 si-apd_kapd9007e.pdf。技术笔记 Technical note / APD modules 标 759 KB/PDF，文件名是 apd_modules_kacc9010e.pdf。这一页没有列出安全注意事项。";

export const apdModuleProducts = [
  {
    id: "c5658",
    date: "2019-05",
    companyId: "hamamatsu",
    category: "product",
    title: "C5658：滨松 APD 模块",
    summary:
      "产品页没有写发布日期。手册文件名是 c5658_kacc1023e.pdf。末页写 Cat. No. KACC1023E06 和 May 2019 DN，并写 Information described in this material is current as of May 2019，记为约 2019 年 5 月。索引 newState 是 false，这一行是第 1 行。类型写 High-speed type。有效感光面 φ0.5 mm，φ 是 U+03C6。内置传感器产品页写成 S12023-05-03。光电灵敏度 2.50 × 10^5 V/W。高频截止 1000 MHz，低频截止 0.05 MHz。手册应用写 Laser radar、FSO 和 Optical rangefinder，对不上现有应用标签，所以应用留空。",
    applications: [],
    technologies: [],
    models: [
      page("C5658", "2019-05", part("C5658"), [
        "产品页没有写发布日期。页面标题和 og:title 写成 APD module C5658 | Hamamatsu Photonics，竖线前面是一个空格。keywords 写 APD modules，末尾有一个空格。这一页有 name=\"description\"，内容和 og:description 相同。说明和正文相同。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High-speed type, Active area: Φ0.5 mm，Φ 是 U+03A6。二级标题下面是一个空的 p，然后是正文。正文写 The C5658 is a highly sensitive photodetector consisting of a Si APD (avalanche photodiode), a bias power supply and a low-noise amplifier, all integrated into a compact case. The APD used has an effective active area of φ0.5 mm to allow efficient coupling to a light beam in applications such as spatial light transmission. The APD internally multiplies the photocurrent to produce an ample gain (set to 100 times for C5658) and also features high-speed response, achieving detection limits up to 1 GHz wideband and -48 dBm (16 nWr.m.s.) noise level in combination with the low-noise amplifier. C5658 also incorporates a thermosensor and a temperature-compensated bias power supply necessary for stable operation of the APD. Highly sensitive optical measurements can be made just by supplying +12 V to C5658.。φ 是 U+03C6。正文后面是特性。特性前面是 br，Features 是粗体，后面是 br。特性行首是连字符，后面没有空格：High-speed response and high sensitivity、Flat frequency characteristics、Compact and lightweight、Single power supply operation。说明把 C5658. 和 Features 接上，中间没有空格，并写成 Features-High-speed response and high sensitivity-Flat frequency characteristics-Compact and lightweight-Single power supply operation。特性后面又是一个空的 p。下载标 Datasheet 239 KB/PDF。面包屑 aria-label 写 APD module C5658。主图 src 写成 k_c5658_pp_xx.jpg.thumb.252.252.jpg。主图 alt 写 C5658 product photo。没有图注。这一页有 Specifications。规格表写 Type High-speed type，Effective photosensitive area φ0.5 mm，Temperature stability of gain (typ.) ±5.0 %，Built-in sensor S12023-05-03，Photoelectric sensitivity (typ.) 2.50 × 10^5 V/W，5 是上标，× 是 U+00D7，Cooling Non-cooled，Low Band Cut-off Frequency (typ.) 0.05 MHz，High Band Cut-off Frequency (typ.) 1000 MHz，Supply voltage (typ.) 12 V。Measurement condition 写成 Photoelectric sensitivity: M=100, λ=800 nm, 下一行写 Temperature stability of gain: 25±10 ℃，λ 是 U+03BB，℃ 是 U+2103。这一页没有 Spectral response，也没有 Application example。锚点是 Specifications、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。JS__Load--ContentsRelated1 这一块是空的，class 含 State--Hide。相关产品只列 Si APD S12023-05。图片 alt 写 S12023-05 product photo，图注写 Si APD S12023-05，文件名是 k_s12023-05_pp_xx.jpg。S12023-05 前缀不同，已经单独成页。一级标题写 C5658。这一页没有 State--New。",
        "外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KACCA0092EC.svg。coreimg 文件名写成小写 kacca0092ec.svg，时间戳 1635494593496。外形图没有 alt。" +
          docs,
        "索引一级标题写 APD modules。页面标题写 APD modules  | Hamamatsu Photonics，modules 和竖线之间有两个空格。说明写 Our modules take the complexity out of operating an APD with a low-noise amplifier circuit, high voltage power supply, and temperature compensation circuit integrated into a compact solution.。这一行是第 1 行，newState 是 false。productType 写成 High-speed type。productName 写 APD module。productExp 写 High-speed type, Active area: Φ0.5 mm，Φ 是 U+03A6。thumbAlt 写 C5658 product photo。缩略图文件名是 k_c5658_pp_xx.jpg。typeNameSort 写成 C05658。类型的值写成 High-speed，显示写成 High-speed type。感光面的值写成 φ0.5，显示写成 φ0.5 mm，φ 是 U+03C6。高频截止的值写成 1000，显示写成 1000 MHz。低频截止的值写成 0.05，显示写成 0.05 MHz。增益温度稳定性的值写成 ±5.0，显示写成 ±5.0 %。光电灵敏度的值写成 2.50 × 10<sup>5</sup>，显示写成 2.50 × 10<sup>5</sup> V/W。供电的值写成 12，显示写成 12 V。制冷的值写成 Non-cooled，显示写成 Non-cooled。表头写 Part no.、DataSheet、ProductName、Type、Photosensitive area、High band cutoff frequency (typ.)、Low band cutoff frequency (typ.)、Temperature stability of gain (typ.)、Photoelectric sensitivity (typ.)、Supply voltage (typ.)、Cooling 和 Contact。手册标 239 KB。索引 documentName 写成 Datasheet。索引地址 " +
          index +
          "。联系地址末尾没有 .html。这一索引一共 8 行。下一行是第 2 行 C10508-01，前缀不同，不放进这一页。",
        "手册 " +
          sheet +
          "。文件名是 c5658_kacc1023e.pdf。pdf 信息 Title 写 APD module C5658。Author 没有写。封面写 APD module，再写 C5658，再写 Detects optical signals at 1 GHz, with high，下一行写 sensitivity。正文写 The APD module C5658 is a highly sensitive photodetector consisting of a Si APD (avalanche photodiode), a bias power supply and a low-noise amplifier, all integrated into a compact case.。手册把感光面写成 effective photosensitive area of ϕ0.5 mm，ϕ 是 U+03D5，产品页写成 effective active area of φ0.5 mm。手册应用例子写成 FSO (free space optics)，产品页写成 spatial light transmission。手册写成 set to 100 times for the C5658，产品页没有 the。手册噪声写成 16 nW rms，产品页写成 16 nWr.m.s.。手册写成 supplying +12 V to the C5658，产品页没有 the。特性写 High-speed response and high sensitivity、Flat frequency characteristics、Compact and lightweight、Single power supply operation。应用写 Laser radar、FSO、Optical rangefinder。绝对最大供电 +13.5 V。最大入射光 Continuous input 10 mW。工作温度 0 to +50 °C，贮存温度 -20 to +70 °C，° 是 U+00B0。注写 Exceeding the absolute maximum ratings even momentarily may cause a drop in product quality. Always be sure to use the product within the absolute maximum ratings.。光电特性表头写 Ta=25 °C, Vcc=12 V, output terminated with 50 Ω，Ω 是 U+03A9。光谱范围 400 to 1000 nm。感光面 ϕ0.5 mm。量子效率 70%，条件 λ=800 nm。截止频率 High band 1 GHz，Low band 50 kHz，条件 (-3 dB)。产品页把高频写成 1000 MHz，把低频写成 0.05 MHz。探测灵敏度 2.5 × 10^5 V/W，条件 λ=800 nm。产品页写成 2.50 × 10^5 V/W，并写条件 M=100, λ=800 nm。增益稳定性 ±5.0%，条件 25 °C ± 10 °C。噪声 -48 dBm，条件 Dark state。输出阻抗 50 Ω。VSWR 1.5。1 dB 压缩点 3 μW，μ 是 U+03BC。VSWR 注写 VSWR (voltage standing wave ratio)。后面写 If internal matching of elements on a signal transmission line (matching between element input/output impedance and signal line impedance) is poor, signal reflections occur that generate standing waves on the signal line. The VSWR is the ratio of standing wave maximum amplitude (V max.) to minimum amplitude (V min.) and indicates how well the impedance is internally matched. When this internal matching is complete, no standing waves exit and the VSWR is 0 (zero).，手册把 exist 印成 exit。信号输出 SMA。供电接头 D-sub 9-pin。结构表供电 +12 ± 0.1 V。电流消耗 100 mA。外形 Excluding projecting parts 28 × 50 × 60 mm。重量 120 g。光谱响应图条件写 Typ. Ta=25 °C, λ=800 nm, M=100，图号 KACCB0551EA。脉冲响应图写 Output voltage (mV) 100 mV/div. 和 Time 500 ps/div.，图号 KACCB0050EB。频率响应图号 KACCB0051EC。框图写 Gain : 100、High band: 1 GHz、Low band : 50 kHz、Thermosensor、Temperature-compensated bias voltage 200 V，图号 KACCC0135ED。外形图题写 Dimensional outline (unit: mm)，图上写 Photosensitive area、Photosensitive surface、Signal output connector (SMA)、Power supply connector (D-sub)、Mounting threaded hole M6 (depth: 6)，尺寸写 60.0、50.0、28.0、4.5、50.0 和 1.0。图号 KACCA0092EC。产品页资源名是 KACCA0092EC.svg。引脚图号 KACCC0134EA。引脚 1 是 +12 V，引脚 3 是 GND，其余是 NC。配套接头写 Mating connector (supplied): DE-9S (made by JAE) or equivalent。配件写 CD-ROM (Instruction Manual) 和 D-sub connector。光盘和接头不是传感器，不放进这一页。相关信息写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项把 Disclaimer 印成 Dislaimer。末页写 Information described in this material is current as of May 2019.，May 后面没有逗号。目录号写 Cat. No. KACC1023E06 May 2019 DN。记为约 2019 年 5 月。选型指南 " +
          guide +
          "，产品页标 2.6 MB/PDF。目录号 KAPD0001E15，页脚写 Jun. 2026 DN，并写 Information described in this material is current as of June 2026，记为约 2026 年 6 月。第 19 页把 High-speed type C5658 的特性写成 Can be used in a wide-band frequency range (up to 1 GHz)。同一页图上写 C5658、50 kHz to 1 GHz 和 2.5 × 10^5 V/W。第 20 页 High speed 这一行写感光面 ɸ0.5，ɸ 是 U+0278，Built-in APD 写成 S12023-05，产品页写成 S12023-05-03。低频 50 kHz，高频 1 GHz，光电转换灵敏度 2.5 × 10^5，最小探测限 16，供电 +12，外形 28 × 50 × 60。注 *1 写 Area in which a typical gain can be obtained。手册应用写 Laser radar、FSO 和 Optical rangefinder，对不上现有应用标签。没有写 TOF，也没有写飞行时间。这一只是 APD 模块，光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
];
