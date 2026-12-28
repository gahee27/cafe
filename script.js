"use strict";
const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
document.querySelectorAll('input[type=date]').forEach(el=>{el.min=today;});
const list=document.querySelector("#order-items"),total=document.querySelector("#order-total"),add=document.querySelector("#add-item");
const template=list.firstElementChild.cloneNode(true);
function updateTotal(){let sum=0;list.querySelectorAll(".order-line").forEach(line=>{let select=line.querySelector("select"),qty=line.querySelector("input");let price=Number(select.selectedOptions[0].textContent.match(/([\d,]+)원/)[1].replace(/,/g,""));sum+=price*(Number(qty.value)||0);line.querySelector(".remove-line").hidden=list.children.length===1;});total.textContent=sum.toLocaleString("ko-KR")+"원";add.disabled=list.children.length>=20;}
add.addEventListener("click",()=>{if(list.children.length>=20)return;list.append(template.cloneNode(true));updateTotal();});
list.addEventListener("input",updateTotal);
list.addEventListener("click",e=>{if(e.target.matches(".remove-line")&&list.children.length>1){e.target.closest(".order-line").remove();updateTotal();}});
// 오프라인에서는 접수 내용을 서버로 보내지 않습니다.
document.querySelectorAll("form[data-kind]").forEach(form=>{
  form.addEventListener("submit",event=>{
    event.preventDefault();
    form.querySelector(".form-result").textContent="미리보기입니다. 실제 접수는 사이트를 배포한 뒤 이용할 수 있습니다. 정보는 저장되지 않았습니다.";
  });
});
updateTotal();
