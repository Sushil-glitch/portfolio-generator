// Picture addresses exactly as listed in the design brief
export const GIFS = [
 "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
 "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
 "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
 "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
 "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
 "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
 "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
 "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
 "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
 "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
 "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
 "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
 "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
 "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
 "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
 "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
 "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
 "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
 "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
 "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
 "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif"
]

/** top-left, bottom-left, top-right, bottom-right */
export const DECOR = [
 "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
 "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
 "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
 "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
]

/** Local picture used only when one of the addresses above (or a project picture) fails to load. */
export const BACKUP: Record<string, string> = {
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85": "/img/headphones.webp",
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85": "/img/knot.webp",
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85": "/img/bottle.webp",
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85": "/img/donut.webp",
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85": "/img/stack.webp",
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85": "/img/planet.webp",
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85": "/img/city.webp",
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85": "/img/crystals.webp",
 "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85": "/img/rocket.webp",
 "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif": "/img/headphones.webp",
 "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif": "/img/knot.webp",
 "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif": "/img/bottle.webp",
 "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif": "/img/donut.webp",
 "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif": "/img/stack.webp",
 "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif": "/img/planet.webp",
 "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif": "/img/city.webp",
 "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif": "/img/crystals.webp",
 "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif": "/img/rocket.webp",
 "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif": "/img/headphones.webp",
 "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif": "/img/knot.webp",
 "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif": "/img/bottle.webp",
 "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif": "/img/donut.webp",
 "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif": "/img/stack.webp",
 "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif": "/img/planet.webp",
 "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif": "/img/city.webp",
 "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif": "/img/crystals.webp",
 "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif": "/img/rocket.webp",
 "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif": "/img/headphones.webp",
 "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif": "/img/knot.webp",
 "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif": "/img/bottle.webp",
 "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png": "/img/moon.webp",
 "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png": "/img/blob.webp",
 "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png": "/img/cube.webp",
 "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png": "/img/ring.webp"
}
