const data=window.SITE_DATA||{sponsors:[]};const gallery=document.querySelector("#sponsor-gallery");const count=document.querySelector("#sponsor-count");for(const[name,file,prize]of data.sponsors){const figure=document.createElement("figure");const button=document.createElement("button");const image=document.createElement("img");const caption=document.createElement("figcaption");if(file){const src=`assets/${file}`;button.type="button";button.className="zoom";button.dataset.image=src;button.dataset.alt=`${name} ${prize || "賞品スポンサー告知"}`;image.style.aspectRatio="1";image.style.objectFit="contain";image.src=src;image.alt=`${name} ${prize || "賞品スポンサー告知"}`;image.loading="lazy";image.decoding="async";button.append(image);figure.append(button)}else{figure.classList.add("text-only")}
caption.textContent=name;
if(prize){
  const label=document.createElement("span");
  label.className="prize-name";
  label.textContent=prize;
  caption.append(label);
}
figure.append(caption);gallery.append(figure)}count.textContent=String(new Set(data.sponsors.map(([name]) => name)).size);const viewer=document.querySelector("#viewer");const viewerImage=viewer.querySelector("img");const closeButton=viewer.querySelector(".dialog-close");document.addEventListener("click",event=>{const button=event.target.closest(".zoom");if(!button||typeof viewer.showModal!=="function")return;viewerImage.src=button.dataset.image;viewerImage.alt=button.dataset.alt||"告知画像の拡大表示";viewer.showModal()});closeButton.addEventListener("click",()=>viewer.close());viewer.addEventListener("click",event=>{if(event.target===viewer)viewer.close()});
