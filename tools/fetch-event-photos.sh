#!/bin/bash
# Downloads the event photos that still live on the old Wix site into
# public/work/events/ so they can be reviewed, blurred and served locally.
# Run from the project folder:  bash tools/fetch-event-photos.sh
cd "$(dirname "$0")/.." || exit 1
mkdir -p public/work/events
ok=0; fail=0
get() {
  if curl -fsSL --max-time 60 -o "public/work/events/$2" "https://static.wixstatic.com/media/$1"; then ok=$((ok+1)); echo "  saved $2"; else fail=$((fail+1)); echo "  FAILED $1"; fi
}
get "506540_7cc8ab1c8a0a40e1850dbd63520a2382f000.jpg" "event-01.jpg"
get "81231b_81e64f0f1fd34fe6ae5d1c1a38ff4fa6~mv2.jpg" "event-02.jpg"
get "506540_7371bcb93ad741a8969bf9893f3c42ec~mv2.jpg" "event-03.jpg"
get "81231b_f3998642f61d4624af4dbe8b03aaccf6~mv2.jpg" "event-04.jpg"
get "506540_07fdb13b225d44c88099f7bfc07deee1f000.jpg" "event-05.jpg"
get "506540_534ae00c1b6648c89122601963445564~mv2.jpg" "event-06.jpg"
get "81231b_b60c285db05f4ee697d705a09849d015~mv2.jpg" "event-07.jpg"
get "81231b_6f18e1a04c3a441a850f44fc6df3c8b4~mv2.jpg" "event-08.jpg"
get "81231b_881d6ead66844407be897c40020f253a~mv2.jpg" "event-09.jpg"
get "81231b_8b9a5941ab88495cbb3fc1dea318ee1d~mv2.jpg" "event-10.jpg"
get "81231b_4d6aec1924194d60bac83b753d944cf3~mv2.jpg" "event-11.jpg"
get "506540_b5c5319c9fd64b41834bb3e0bf95c217~mv2.jpg" "event-12.jpg"
get "81231b_cbd849dd9f83413ca948657fa9bb5727~mv2.jpg" "event-13.jpg"
get "81231b_f938854487ab41fba46ca7431ee726e2~mv2.jpg" "event-14.jpg"
get "506540_abd92d22b9de46cb803d212bf86ae6d6f000.jpg" "event-15.jpg"
get "506540_deec1b2519a14f7faf2383f5079ab892f000.jpg" "event-16.jpg"
get "506540_761ec290c2f34e189ed00fddbfa1a8cdf000.jpg" "event-17.jpg"
get "506540_12be06b1c16f4a24a09a54620515b0b3f000.jpg" "event-18.jpg"
get "81231b_ab37785949504e34b81cf83b0fb68f31~mv2.jpg" "event-19.jpg"
get "81231b_cf099f8cda0445f98ab2d2149cc6321a~mv2.jpg" "event-20.jpg"
get "81231b_22416be823ed4acb81d921a3c43eab27~mv2.jpg" "event-21.jpg"
get "81231b_dc9a878908d44b8d95e1fdb2e324357a~mv2.jpg" "event-22.jpg"
get "81231b_ef638b00acd141659b7068c5b8530bd0~mv2.jpg" "event-23.jpg"
get "81231b_13f91c9e89e042b9ab0cd7f42708df83~mv2.jpg" "event-24.jpg"
get "506540_f6e16f054d944fc89c561bd789c3749c~mv2.jpg" "event-25.jpg"
get "506540_8f409386c79241a09b85b753d035c24e~mv2.jpg" "event-26.jpg"
get "506540_b0ad361f89fd45618b685ee43f0e8dc3~mv2.jpg" "event-27.jpg"
get "506540_f339de76671e4dd3b9183c26d007cc0d~mv2.jpg" "event-28.jpg"
get "506540_9435882fc07f409b944dff376764c76d~mv2.jpg" "event-29.jpg"
get "506540_af9f6f7bfa9e49feaad0324b5643d6bf~mv2.jpg" "event-30.jpg"
echo "Done: $ok saved, $fail failed. Tell Claude when this has finished."
