const WIX_MEDIA = "https://static.wixstatic.com/media";

export function wixImage(filename: string): string {
  return `${WIX_MEDIA}/${filename}`;
}

export const images = {
  homeBg: wixImage("bc3ec7bc825c4e6ca746c659189cea83.jpg"),
  homeHero: wixImage("1e47b2_5933ee74ead1423ea0746d23c30f1b4e~mv2.png"),
  partnerLogo1: wixImage("035244_d689ceddf4ed40e1b2122bab3a5e38fc~mv2.png"),
  partnerLogo2: wixImage("035244_d8e2397534c24db1a7e7a10991d73ccc~mv2.png"),
  siteIcon: wixImage("84770f_f7a075b82a84470297070fc65e2508df~mv2.png"),
  gesimLogo: wixImage("fa7ef1_8ad2ca85c3e44a6ca780903c959959e2~mv2.png"),
  gesimLogoSlogan: wixImage("fa7ef1_3cf03d3e61504cb0a201762a2602426b~mv2.png"),

  bioscaffolder: {
    bg: wixImage("fa7ef1_e12c2abf417244d38082b74323f7241ef000.jpg"),
    hero: wixImage("fa7ef1_6f78bdb8d2f143fab37653aa6a72fcac~mv2.png"),
    safeMate: wixImage("fa7ef1_9b67616f941e4213a1efc0410cea2a77~mv2.jpg"),
    cartridge: wixImage("fa7ef1_1b41e4159fb342dab5c0d77db79c5b09~mv2.png"),
    earPrint: wixImage("fa7ef1_2dc4bb1dab234c6d9d82c6d1e100f7da~mv2.jpg"),
    scaffold1: wixImage("fa7ef1_61176a2efa7a463ab8e51dd8bbddf556~mv2.jpg"),
    scaffold2: wixImage("fa7ef1_f20511e4a34b4bd7bf47756404c665b4~mv2.jpg"),
    semScaffolds: wixImage("fa7ef1_056a2047628b43cfa8afb4fa59910cc3~mv2.png"),
    coreShell: wixImage("fa7ef1_b4ee12b26fb44bbcaa37ad7adecdc403~mv2.jpg"),
    filament: wixImage("fa7ef1_25b11042baa2404eb959f5b8be13dce4~mv2.jpg"),
    coaxial: wixImage("fa7ef1_dea3716cc13c425aa376ac4a2fbe67d2~mv2.jpg"),
  },

  nanoplotter: {
    bg: wixImage("fa7ef1_61ba6101825c448298adc9b5fdc08610f000.jpg"),
    np21: wixImage("fa7ef1_584d0a5c0a224e4bacceb3852ce84939~mv2.jpg"),
    np21e: wixImage("fa7ef1_91f5cad969b54983890566cf77a14dc3~mv2.jpg"),
    np21eExtended: wixImage("fa7ef1_3e8da8fe5c7348c98d37182290193a72~mv2.jpg"),
    np21Alt: wixImage("fa7ef1_3cf4007d497f4b40bf841981e270ad75~mv2.jpg"),
    trays: wixImage("fa7ef1_12bd1640065a401d8cf5affd423ab762~mv2.jpg"),
    coolableTray: wixImage("fa7ef1_9773dfbce58b4d03b076a80e12f635f5~mv2.jpg"),
    fourTips: wixImage("fa7ef1_72a24cd314244154802bf6d6daaf14cc~mv2.jpg"),
    stroboscope: wixImage("fa7ef1_7f1cfcbaa54c43eaa5fb295b6185c1a9~mv2.jpg"),
    camera: wixImage("fa7ef1_2e153cd4a31a4722b5f812f2da5b4a91~mv2.jpg"),
    mtpNest: wixImage("fa7ef1_975bfba2027146fa946a533117b07757~mv2.jpg"),
  },

  microContactPrinter: {
    bg: wixImage("fa7ef1_2e5d5d386eff4603a32e2dc68c479fcef000.jpg"),
    hero: wixImage("fa7ef1_5345cede19c0415495fabd3bc6c9fb30~mv2.png"),
    ucp41: wixImage("fa7ef1_9a03f478f4d3420ba5420d32bc71f87f~mv2.jpg"),
    worktray: wixImage("fa7ef1_63686f82859d4b86a670513082748ca2~mv2.png"),
    stampSizes: wixImage("fa7ef1_9d17e3d590a942919a295b4fce6425e7~mv2.jpg"),
    principle: wixImage("fa7ef1_2af1280522b9441abefb6142f2d6e8e9~mv2.png"),
    inkSpinning: wixImage("fa7ef1_ca4191e0a3e14174aa1d4dc5ec68a5c3~mv2.png"),
    detaching: wixImage("fa7ef1_d51bb625c21e48dda3f662df20150bb1~mv2.png"),
    microneedle: wixImage("fa7ef1_edcf0c4508544d9c8cd7560929dde376~mv2.jpg"),
    nanopillars: wixImage("fa7ef1_250beb1e15f74defaf7c4e1cd59a309a~mv2.jpg"),
    snapshot: wixImage("fa7ef1_aa8e0e5757844feda57fa4af7359167d~mv2.png"),
    powderPip: wixImage("fa7ef1_8bbba843565548ed90718c7e47117094~mv2.jpg"),
    powderPip2: wixImage("fa7ef1_5e0eaecdcc644c1ea7c1e1f537b85322~mv2.png"),
    download: wixImage("fa7ef1_c6b9764ffb9c483f884b89d97b8634c8~mv2.jpg"),
  },

  bSys: {
    bg: wixImage("fa7ef1_1912c3cb8fb64647b0fdd0a5a2509542f000.jpg"),
    long: wixImage("fa7ef1_eb7a4e817942408ebf448360fe03678f~mv2.jpg"),
    short: wixImage("fa7ef1_5ef306db10f3498f9e05d58c3c9960db~mv2.png"),
    toolhead: wixImage("fa7ef1_646e276b8197483ea17612a6141f6963~mv2.jpg"),
    headTools: wixImage("fa7ef1_b9c7f0e0e2664264b44055c670a2fc0e~mv2.jpg"),
    lumenDispenser: wixImage("fa7ef1_c04f09a63d4548f7a584b08a668f4d51~mv2.jpg"),
    vacuumGripper: wixImage("fa7ef1_1db5ce9b0a034794816ff3bf637cf0fe~mv2.jpg"),
    syringeNeedle: wixImage("fa7ef1_19905da49e8c43d78337b0daa03b8f93~mv2.png"),
    flipTube: wixImage("fa7ef1_c90acac783f8474392c2c8fbd20cc04b~mv2.jpg"),
  },

  microneedle: {
    master: wixImage("fa7ef1_f226c5dba89b4b63bfcc5d57edba569c~mv2.png"),
    pdmsCasting: wixImage("fa7ef1_def9dbddb3564e569364cf7c1d424ffd~mv2.jpg"),
    stamp: wixImage("fa7ef1_40155e43909d469da3874db152e56404~mv2.png"),
    resin: wixImage("fa7ef1_f46203aedd8f475bbc36466cd4c0e6e3~mv2.png"),
    vacuumStamp: wixImage("fa7ef1_4ce8d4bb8154422cb30b0d011935ec3e~mv2.jpg"),
    uvCuring: wixImage("fa7ef1_e4e2adfd84004beea61b402051ec36c4~mv2.png"),
    array: wixImage("fa7ef1_fcb1b97ba9ed4eee8ff699b49a5b8b59~mv2.png"),
  },
} as const;

export type ContentImage = {
  src: string;
  alt: string;
  caption?: string;
};
