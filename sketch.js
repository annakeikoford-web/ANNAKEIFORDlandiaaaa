let clickmebtn;

function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
  clickmebtn = createButton('click meeee');
  clickmebtn.position(800, 200);
  clickmebtn.mousePressed(goToNext);
}

function draw() {
}

function goToNext() {
  window.location.href = 'page2.html';
}
