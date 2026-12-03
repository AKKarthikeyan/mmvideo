#!/bin/zsh
D=/Volumes/DarwinSSD/MMVideo/out/productions/mm-gold-lenders/media_v2/company5
mkdir -p $D; cd $D
A="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15"
M=https://cdn.muthootfinance.com/sites/default/files/files
P=https://www.manappuram.com/sites/default/files
K=https://www.kalyanjewellers.net
T=https://www.titancompany.in/sites/default/files
while read n u; do /usr/bin/curl -sL -m 40 -A "$A" -o "$n" "$u"; echo "$n $(stat -f %z $n)"; done <<L
mu_crowd.webp $M/2020-08/Crowed.webp
mu_why2.webp $M/2020-08/Why-Choose-Us-2_1.webp
mu_why3.webp $M/2020-08/Why-Choose-Us-3_1.webp
mu_bkp.webp $M/2020-08/1-_1_bkp.webp
mu_0806.webp $M/2020-08/2020-08-06.webp
mu_0g0a.webp $M/2022-08/0g0a3669-3.webp
mu_10.webp $M/2022-08/1-0.webp
mu_2.webp $M/2022-08/2.webp
mu_3.webp $M/2022-08/3.webp
mu_5.webp $M/2022-08/5.webp
mu_6.webp $M/2022-08/6.webp
mu_7.webp $M/2022-08/7.webp
mu_branch.jpg $M/2020-08/Branch-locator.jpg
mu_banner.jpg $M/2026-07/Website+Banner_329X194+PX.jpg
mp_akshay.webp $P/2025-11/Akshay-banner.webp
mp_akshay2.webp $P/2025-11/Akshay-kumar.webp
mp_branches.png $P/2025-11/Branches-01.png
mp_contact.jpg $P/2025-11/contact-bg.jpg
mp_purity.webp $P/styles/homepage_article_card/public/2026-10/How%20to%20Check%20Gold%20Purity.png.webp
mp_pergram.webp $P/styles/homepage_article_card/public/2026-10/How%20Is%20the%20Value%20Per%20Gram%20Calculated.png.webp
mp_blog.webp $P/styles/homepage_article_card/public/2026-11/Blog%20Banner%201.jpg.webp
kj_home7.jpg $K/banners/home_banner_7.jpg
kj_roz.jpg $K/banners/KJ_FP_ROZ_.jpg
kj_antara.webp $K/banners/antara-desktop.webp
kj_muhurat.jpg $K/muhurat-vds.jpg
kj_200.jpg $K/news/kalyan-jewellers-launches-its-200th-showroom-globally-at-Jammu.jpg
kj_neck.jpg https://storage.googleapis.com/marketing_emailer/KJ%20Webiste/Necklace-Pop-up.jpg
kj_mangal.jpg https://storage.googleapis.com/marketing_emailer/KJ%20Webiste/Mangalsutra-Pop-up.jpg
kj_ear.jpg https://storage.googleapis.com/marketing_emailer/KJ%20Webiste/Earrings-Pop-up.jpg
ti_bridal.jpeg $T/bridal-trousseau-is-having-a-personal-style%20-moment-m.jpg_0.jpeg
ti_imprint.jpeg $T/her-imprint-her-sparkle-f.jpeg
ti_durga.jpeg $T/durga-pujo-m_1.jpeg
ti_imagined.jpeg $T/imagined-in-india-crafted-for-the-world-h_0.jpeg
ti_nuqoosh.jpeg $T/made-to-leave-a-mark-nuqoosh-f.jpeg
ti_1136.png $T/1136x697_2.png
ti_1336.png $T/1336x697_8.png
ti_sign.jpeg $T/inside-the-making-of%20-sign-of-you-m.jpg.jpeg
L
