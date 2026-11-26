/* ---------- 1. DATA ---------- */
var RAW = [
  ["ORD101","Aarav","West","Laptop","Electronics",4,45000,0.10,"Card"],
  ["ORD102","Diya","North","Chair","Furniture",12,2500,0.05,"UPI"],
  ["ORD103","Krish","South","Phone","Electronics",8,18000,0.08,"Card"],
  ["ORD104","Riya","East","Desk","Furniture",6,7000,0.10,"Cash"],
  ["ORD105","Dev","West","Printer","Electronics",5,12000,0.05,"UPI"],
  ["ORD106","Anaya","North","Notebook","Stationery",50,80,0.00,"Cash"],
  ["ORD107","Yash","South","Laptop","Electronics",3,45000,0.12,"Card"],
  ["ORD108","Kiara","East","Chair","Furniture",15,2500,0.08,"UPI"],
  ["ORD109","Om","West","Phone","Electronics",10,18000,0.05,"Card"],
  ["ORD110","Myra","North","Desk","Furniture",4,7000,0.10,"UPI"],
  ["ORD111","Aarav","South","Printer","Electronics",7,12000,0.08,"Cash"],
  ["ORD112","Diya","East","Notebook","Stationery",80,80,0.05,"UPI"],
  ["ORD113","Krish","West","Laptop","Electronics",2,45000,0.05,"Card"],
  ["ORD114","Riya","North","Phone","Electronics",6,18000,0.10,"UPI"],
  ["ORD115","Dev","South","Chair","Furniture",20,2500,0.05,"Cash"],
  ["ORD116","Anaya","East","Desk","Furniture",8,7000,0.08,"Card"],
  ["ORD117","Yash","West","Notebook","Stationery",100,80,0.00,"UPI"],
  ["ORD118","Kiara","North","Printer","Electronics",4,12000,0.12,"Card"],
  ["ORD119","Om","South","Laptop","Electronics",5,45000,0.10,"UPI"],
  ["ORD120","Myra","East","Phone","Electronics",7,18000,0.05,"Cash"],
  ["ORD121","Aarav","North","Chair","Furniture",10,2500,0.08,"Card"],
  ["ORD122","Diya","West","Desk","Furniture",5,7000,0.05,"UPI"],
  ["ORD123","Krish","East","Printer","Electronics",6,12000,0.10,"Card"],
  ["ORD124","Riya","South","Notebook","Stationery",120,80,0.00,"Cash"],
  ["ORD125","Dev","West","Phone","Electronics",9,18000,0.08,"UPI"]
];

var ROWS = RAW.map(function(r){
  var gross = r[5] * r[6];
  var discAmt = Math.round(gross * r[7]);
  var net = gross - discAmt;
  return {
    id:r[0], sp:r[1], region:r[2], product:r[3], cat:r[4],
    units:r[5], price:r[6], disc:r[7], pay:r[8],
    gross:gross, discAmt:discAmt, net:net,
    status: net >= 100000 ? "High" : "Normal",
    inc: net >= 100000 ? 2000 : 500
  };
});

function inr(n){ return "\u20B9" + n.toLocaleString("en-IN"); }

var TOT = {
  gross: ROWS.reduce(function(a,r){return a+r.gross;},0),
  disc : ROWS.reduce(function(a,r){return a+r.discAmt;},0),
  net  : ROWS.reduce(function(a,r){return a+r.net;},0),
  inc  : ROWS.reduce(function(a,r){return a+r.inc;},0),
  units: ROWS.reduce(function(a,r){return a+r.units;},0)
};

/* ---------- 2. HELPERS ---------- */
function escHtml(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function escAttr(s){ return escHtml(s).replace(/"/g,"&quot;"); }

function copyText(text, btn){
  var done = function(){
    var old = btn.textContent;
    btn.textContent = "Copied \u2713";
    btn.classList.add("ok");
    setTimeout(function(){ btn.textContent = old; btn.classList.remove("ok"); }, 1400);
  };
  if (navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  } else { fallback(); }
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select();
    try {
      if (document.execCommand("copy")) done();
      else { btn.textContent = "Select and copy manually"; }
    } catch(e){ btn.textContent = "Select and copy manually"; }
    document.body.removeChild(ta);
  }
}
