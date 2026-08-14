#!/usr/bin/env bash
set -u

project_dir="$(cd "$(dirname "$0")/.." && pwd)"
output_dir="$project_dir/assets/source-originals"
mkdir -p "$output_dir"

download() {
  local filename="$1"
  local url="$2"
  if [[ -s "$output_dir/$filename" ]]; then
    printf 'kept %s\n' "$filename"
    return
  fi
  if curl -L --fail --retry 4 --retry-all-errors --connect-timeout 20 --max-time 180 \
    --silent --show-error "$url" -o "$output_dir/$filename"; then
    printf 'saved %s\n' "$filename"
  else
    printf 'failed %s\n' "$filename" >&2
  fi
}

download "home-hero-two-aircraft.jpg" "https://static.wixstatic.com/media/61ca72_f597543ffe794d76bda89f08f6a472f0~mv2.jpg"
download "home-training.jpg" "https://static.wixstatic.com/media/61ca72_8956d919e63e49009909cd13607c993d~mv2.jpg"
download "home-base-aerial.jpg" "https://static.wixstatic.com/media/61ca72_326ed7a203c1418fa32c85d78808fd56~mv2.jpg"
download "home-ski-plane.jpg" "https://static.wixstatic.com/media/61ca72_10cd95416ed340b1974eab61b4bbb1ac~mv2.jpg"
download "home-mosaic-aerial.jpg" "https://static.wixstatic.com/media/61ca72_c186b2d08efd4a75a0d01c35c0fa0c60~mv2.jpg"
download "gallery-01.jpg" "https://static.wixstatic.com/media/61ca72_4ebff5563d2a4b508666a3c2aa22979a~mv2.jpg"
download "gallery-02.jpg" "https://static.wixstatic.com/media/61ca72_fc4a4dc3a96d46f293373cb9e150464e~mv2.jpg"
download "gallery-03.jpg" "https://static.wixstatic.com/media/61ca72_017d7fffafec461cbd51de51cb8dcc07~mv2.jpg"
download "gallery-04.png" "https://static.wixstatic.com/media/61ca72_86c009964daf4ef5a44fb38b88ad2201~mv2.png"
download "gallery-05.jpg" "https://static.wixstatic.com/media/61ca72_23bdcefa3eee43528074196bd728539a~mv2.jpg"
download "gallery-06.jpg" "https://static.wixstatic.com/media/61ca72_af2cc1c107704e33903f63c9457f99d5~mv2.jpg"
download "gallery-07.jpg" "https://static.wixstatic.com/media/61ca72_65894d77555a4c5097e4274df71c1d79~mv2.jpg"
download "gallery-08.jpg" "https://static.wixstatic.com/media/61ca72_7c9586a042324f67b9d8cdd0f0b86afa~mv2.jpg"
download "gallery-09.jpg" "https://static.wixstatic.com/media/61ca72_59fe134b20c94f81ada91a86b0e10890~mv2.jpg"
download "gallery-10.jpg" "https://static.wixstatic.com/media/61ca72_7b8ebc5564a34df8992ffacb3ea36dcd~mv2.jpg"
download "gallery-11.jpg" "https://static.wixstatic.com/media/61ca72_4c279f04e7284e1ca08d3a54642588ed~mv2.jpg"
download "gallery-12.jpg" "https://static.wixstatic.com/media/61ca72_82310187024241a0ad07e135fb7eabd1~mv2.jpg"
download "gallery-13.jpg" "https://static.wixstatic.com/media/61ca72_897465fb03dc4887a7680ede08a15b62~mv2.jpg"
download "gallery-14.jpg" "https://static.wixstatic.com/media/61ca72_a18366f6957244e6a3e87af47fedd90b~mv2.jpg"
download "gallery-15.jpg" "https://static.wixstatic.com/media/61ca72_909a50be517c40ff9bb4f29271e134ab~mv2.jpg"
download "gallery-16.jpg" "https://static.wixstatic.com/media/61ca72_33457d2ab0b64fa88c9750f6cd265266~mv2.jpg"
download "gallery-17.jpg" "https://static.wixstatic.com/media/61ca72_5181e020e3474e96ac047b8c27a79307~mv2.jpg"
download "gallery-18.jpg" "https://static.wixstatic.com/media/61ca72_e98055e719704394bdb3d5fba666f293~mv2.jpg"
download "gallery-19.jpg" "https://static.wixstatic.com/media/61ca72_3af9d83f95834ff7920a9173d02c91b3~mv2.jpg"
download "gallery-20.jpg" "https://static.wixstatic.com/media/61ca72_374c8ea4369742069cf0735879cf6aa8~mv2.jpg"
download "gallery-21.jpg" "https://static.wixstatic.com/media/61ca72_dcaaf836581d413695d9e33f442269e4~mv2.jpg"
download "gallery-22.jpg" "https://static.wixstatic.com/media/61ca72_1ec819b108d94775a8d3506980340775~mv2.jpg"
download "gallery-23.jpg" "https://static.wixstatic.com/media/61ca72_ab486dd27b1d471c9170c18eb6af1894~mv2.jpg"
download "gallery-24.jpg" "https://static.wixstatic.com/media/61ca72_26344f20dc214d1b913c8f5814fc0d72~mv2.jpg"
download "gallery-25.jpg" "https://static.wixstatic.com/media/61ca72_01aa43f721704d91b9dc0d7bc6f922b1~mv2.jpg"
download "partner-sportys-training-affiliate.jpg" "https://static.wixstatic.com/media/61ca72_966ec6fa90354901bedf6b2117cf1aa7~mv2.jpg"
download "partner-maverick.png" "https://static.wixstatic.com/media/61ca72_df767f9fd49643eb8c03e140579bf0e1~mv2.png"
download "partner-sportys-dealer.png" "https://static.wixstatic.com/media/61ca72_f6e4eec6e671476896810da299a3bf96~mv2.png"
download "partner-waupaca-chamber.webp" "https://static.wixstatic.com/media/61ca72_3ba9b91bbf174cab87e76c8c24733811~mv2.webp"
download "partner-inspire-wisconsin.png" "https://static.wixstatic.com/media/61ca72_bb9ba7335e734a5abfb0b5a1ae369acf~mv2.png"
download "celestial-kinetics-logo.png" "https://static.wixstatic.com/media/61ca72_e6a49b80b2854ae48731463b5a4f6686~mv2.png"
download "fleet-cessna-172m-n20079.png" "https://static.wixstatic.com/media/61ca72_3e0436d478ae4c849d50ac644735f5ea~mv2.png"
download "speaker-todd-kirsteatter.png" "https://static.wixstatic.com/media/61ca72_62e9343d046e4e8b9384cc1e951406ea~mv2.png"
download "speaker-noah-lencki.jpg" "https://static.wixstatic.com/media/61ca72_f98bc329e76c4c3aac9a34d6ac5cc88e~mv2.jpg"
download "hangar-2025.jpg" "https://static.wixstatic.com/media/61ca72_714ef5ecfdfd43528801d5fffc69d8ef~mv2.jpg"
download "fleet-cessna-150f-n7928f.jpg" "https://static.wixstatic.com/media/61ca72_d89eb2d57029434faf99f08b3aec43ce~mv2.jpg"
download "fleet-piper-pa12-n78702.jpg" "https://static.wixstatic.com/media/61ca72_dd3d47e4ab90426d9cec38075a4c27ef~mv2.jpg"
download "fleet-cessna-172m-n20693.jpg" "https://static.wixstatic.com/media/61ca72_2445983879dc4ff8b4c125ba15b66bdb~mv2.jpg"
download "fleet-cessna-cardinal-177-n3292t.jpg" "https://static.wixstatic.com/media/61ca72_7de2fa5757d44c1eac2cea636ad4b961~mv2.jpg"
download "fleet-cessna-150g-n8531j.png" "https://static.wixstatic.com/media/61ca72_e9ce6c9a50c64e62b51cd65b5b4ad33f~mv2.png"
download "fleet-gleim-batd.png" "https://static.wixstatic.com/media/61ca72_1437ec3a0be64681b7bad945c1327235~mv2.png"
download "about-header.jpg" "https://static.wixstatic.com/media/61ca72_d332cb88417b4ca5b9116542ba75772d~mv2.jpg"
download "instructor-kent-sykes.png" "https://static.wixstatic.com/media/61ca72_283a18be7d0847f9a7d7341412ada636~mv2.png"
download "instructor-noah-lencki.jpg" "https://static.wixstatic.com/media/61ca72_0eac581cc26f41f5b3eb09f6c9c7869d~mv2.jpg"
download "instructor-zach-rohrbeck.png" "https://static.wixstatic.com/media/61ca72_e127dd762ef747499d6f31ec8e3ee256~mv2.png"
download "instructor-leah-kirsteatter.jpeg" "https://static.wixstatic.com/media/61ca72_8610d47455de477ca1c70ed310c6e61b~mv2.jpeg"
download "instructor-riley-voltolina.png" "https://static.wixstatic.com/media/61ca72_3fba085ea8674856afe0b2a02cef2231~mv2.png"
download "contact-hero.png" "https://static.wixstatic.com/media/61ca72_ccbe5057508f4d70b3be06a665d5454a~mv2.png"
download "faa-mark.gif" "https://static.wixstatic.com/media/61ca72_4d91b43603b7499bba254afae2d42887~mv2.gif"

printf '\nDownloaded %s source assets to %s\n' "$(find "$output_dir" -type f | wc -l | tr -d ' ')" "$output_dir"
