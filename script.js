const studentName=document.getElementById("studentName");
const classSection=document.getElementById("classSection");
const subject=document.getElementById("subject");
const theme=document.getElementById("theme");
const projectTitle=document.getElementById("projectTitle");
const pages=document.getElementById("pages");
const format=document.getElementById("format");
const paper=document.getElementById("paper");
const deliveryType=document.getElementById("deliveryType");
const price=document.getElementById("price");

const address=document.getElementById("address");
const city=document.getElementById("city");
const state=document.getElementById("state");
const pincode=document.getElementById("pincode");
const mobile=document.getElementById("mobile");

function calc(){
  let total=
    (Number(subject.value)||0)+
    (Number(format.value)||0)+
    (Number(paper.value)||0)+
    (deliveryType.value==="Fast"?100:0)+
    (Number(pages.value)||0)*10;
  price.innerText=total;
}

document.querySelectorAll("input,select").forEach(el=>{
  el.addEventListener("input",calc);
});

document.getElementById("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  document.getElementById("previewText").innerText=
`Name: ${studentName.value}
Class: ${classSection.value}
Subject: ${subject.options[subject.selectedIndex].text}
Theme: ${theme.value}
Title: ${projectTitle.value}
Pages: ${pages.value}
Format: ${format.options[format.selectedIndex].text}
Total: ₹${price.innerText}`;
  document.getElementById("previewModal").style.display="flex";
});

function goPayment(){
  document.getElementById("previewModal").style.display="none";
  document.getElementById("finalPrice").innerText=price.innerText;
  document.getElementById("paymentModal").style.display="flex";
}

function confirmPayment(){
  document.getElementById("paymentModal").style.display="none";
  document.getElementById("deliveryModal").style.display="flex";
}

function saveDelivery(){
  document.getElementById("deliveryModal").style.display="none";
  showInvoice();
}

function showInvoice(){
  document.getElementById("invName").innerText=studentName.value;
  document.getElementById("invClass").innerText=classSection.value;
  document.getElementById("invSubject").innerText=subject.options[subject.selectedIndex].text;
  document.getElementById("invTheme").innerText=theme.value;
  document.getElementById("invTitle").innerText=projectTitle.value;
  document.getElementById("invPages").innerText=pages.value;
  document.getElementById("invFormat").innerText=format.options[format.selectedIndex].text;
  document.getElementById("invPaper").innerText=paper.options[paper.selectedIndex].text;
  document.getElementById("invAddress").innerText=
`${address.value}, ${city.value}, ${state.value} - ${pincode.value}`;
  document.getElementById("invMobile").innerText=mobile.value;
  document.getElementById("invTotal").innerText=price.innerText;
  document.getElementById("invoiceModal").style.display="flex";
}

function closeModal(){document.getElementById("previewModal").style.display="none"}
function closeAll(){document.querySelectorAll(".modal").forEach(m=>m.style.display="none")}
function goOrder(){document.getElementById("order").scrollIntoView({behavior:"smooth"})}
