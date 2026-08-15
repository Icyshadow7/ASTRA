const products = [
  {id:1,name:"Noir Structured Coat",category:"Outerwear",material:"Italian wool",price:320,badge:"New",newest:10,image:"images/2.jpg",description:"A sharply tailored wool coat with a clean shoulder line, hidden closure and an understated architectural silhouette.",sizes:["XS","S","M","L","XL"]},
  {id:2,name:"Atelier Overshirt",category:"Shirts",material:"Brushed cotton",price:185,badge:"",newest:8,image:"images/3.jpg",description:"A refined overshirt cut from brushed cotton with subtle structure and relaxed proportions for layered everyday wear.",sizes:["S","M","L","XL"]},
  {id:3,name:"Maison Trousers",category:"Trousers",material:"Premium twill",price:160,badge:"Limited",newest:7,image:"images/4.jpg",description:"Pleated tailored trousers with a soft drape, tapered leg and polished waistband finishing.",sizes:["28","30","32","34","36"]},
  {id:4,name:"Oatmeal Cashmere Knit",category:"Knitwear",material:"Cashmere blend",price:210,badge:"New",newest:9,image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=85",description:"A soft cashmere-blend knit with a relaxed neck, dropped shoulder and minimal rib detailing.",sizes:["XS","S","M","L"]},
  {id:5,name:"Obsidian Leather Tote",category:"Accessories",material:"Full-grain leather",price:290,badge:"",newest:5,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85",description:"A structured everyday tote crafted in full-grain leather with a clean magnetic closure and interior pocket.",sizes:["One Size"]},
  {id:6,name:"Ivory Relaxed Shirt",category:"Shirts",material:"Cotton poplin",price:135,badge:"Essential",newest:6,image:"https://images.unsplash.com/photo-1604695573706-53170668f6a6?auto=format&fit=crop&w=1200&q=85",description:"An oversized cotton poplin shirt with dropped shoulders, clean cuffs and a crisp yet effortless finish.",sizes:["XS","S","M","L","XL"]},
  {id:7,name:"Charcoal Longline Blazer",category:"Outerwear",material:"Wool blend",price:275,badge:"New",newest:11,image:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85",description:"A longline tailored blazer with subtle padding, single-button fastening and a fluid modern shape.",sizes:["S","M","L","XL"]},
  {id:8,name:"Slate Wide Trousers",category:"Trousers",material:"Virgin wool",price:175,badge:"",newest:4,image:"images/9.jpg",description:"Wide-leg wool trousers with precise front pleats and a full-length break for elegant movement.",sizes:["28","30","32","34","36"]},
  {id:9,name:"Monogram Silk Scarf",category:"Accessories",material:"Pure silk",price:95,badge:"Gift",newest:3,image:"https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&w=1200&q=85",description:"A lightweight silk scarf finished with a subtle geometric monogram and hand-rolled edges.",sizes:["One Size"]},
  {id:10,name:"Stone Rib Cardigan",category:"Knitwear",material:"Merino wool",price:198,badge:"",newest:2,image:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=85",description:"A merino cardigan with a soft rib texture, elongated sleeves and tonal buttons.",sizes:["XS","S","M","L"]},
  {id:11,name:"Midnight Formal Shirt",category:"Shirts",material:"Mercerized cotton",price:145,badge:"",newest:1,image:"https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=1200&q=85",description:"A polished dark shirt in mercerized cotton with a refined point collar and concealed placket.",sizes:["S","M","L","XL"]},
  {id:12,name:"Minimal Wool Cap",category:"Accessories",material:"Wool felt",price:80,badge:"",newest:0,image:"https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1200&q=85",description:"A minimal wool cap with tonal stitching and discreet interior branding.",sizes:["S/M","L/XL"]}
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = value => `$${value.toFixed(2).replace(".00","")}`;

let state = {
  category:"All",
  sort:"featured",
  cart: JSON.parse(localStorage.getItem("veloraCart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("veloraWishlist") || "[]"),
  promo: localStorage.getItem("veloraPromo") || "",
  modalProduct:null,
  selectedSize:null,
  testimonial:0
};

const saveState = () => {
  localStorage.setItem("veloraCart", JSON.stringify(state.cart));
  localStorage.setItem("veloraWishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("veloraPromo", state.promo);
};

function renderProducts(){
  let list = products.filter(p => state.category === "All" || p.category === state.category);
  if(state.sort === "priceLow") list.sort((a,b)=>a.price-b.price);
  if(state.sort === "priceHigh") list.sort((a,b)=>b.price-a.price);
  if(state.sort === "name") list.sort((a,b)=>a.name.localeCompare(b.name));
  if(state.sort === "newest") list.sort((a,b)=>b.newest-a.newest);

  $("#resultCount").textContent = list.length;
  $("#productsGrid").innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="wishlist-heart ${state.wishlist.includes(p.id) ? "active":""}" data-wishlist="${p.id}" aria-label="Wishlist">${state.wishlist.includes(p.id) ? "♥":"♡"}</button>
        <div class="product-actions">
          <button data-view="${p.id}">Quick View</button>
          <button data-add="${p.id}">Quick Add</button>
        </div>
      </div>
      <div class="product-info">
        <div><h3>${p.name}</h3><p>${p.material}</p></div>
        <span class="price">${money(p.price)}</span>
      </div>
    </article>
  `).join("");
}

function openDrawer(id){
  $$(".drawer").forEach(d=>d.classList.remove("active"));
  $("#"+id).classList.add("active");
  $("#drawerBackdrop").classList.add("active");
  document.body.classList.add("no-scroll");
}
function closeDrawers(){
  $$(".drawer").forEach(d=>d.classList.remove("active"));
  $("#drawerBackdrop").classList.remove("active");
  document.body.classList.remove("no-scroll");
}
function openModal(id){
  $("#"+id).classList.add("active");
  document.body.classList.add("no-scroll");
}
function closeModal(id){
  $("#"+id).classList.remove("active");
  if(!$(".drawer.active")) document.body.classList.remove("no-scroll");
}
function toast(message){
  const el=$("#toast");
  el.textContent=message;
  el.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>el.classList.remove("show"),2200);
}

function defaultSize(p){ return p.sizes[0]; }

function addToCart(productId, size){
  const p=products.find(x=>x.id===productId);
  size=size || defaultSize(p);
  const existing=state.cart.find(i=>i.id===productId && i.size===size);
  if(existing) existing.qty += 1;
  else state.cart.push({id:productId,size,qty:1});
  saveState(); renderCart(); updateCounts(); toast(`${p.name} added to bag`);
}

function toggleWishlist(id){
  if(state.wishlist.includes(id)){
    state.wishlist=state.wishlist.filter(x=>x!==id);
    toast("Removed from wishlist");
  } else {
    state.wishlist.push(id);
    toast("Saved to wishlist");
  }
  saveState(); renderProducts(); renderWishlist(); updateCounts();
}

function updateCounts(){
  $("#cartCount").textContent=state.cart.reduce((a,i)=>a+i.qty,0);
  $("#wishlistCount").textContent=state.wishlist.length;
}

function cartTotals(){
  const subtotal=state.cart.reduce((sum,item)=>{
    const p=products.find(x=>x.id===item.id);
    return sum+p.price*item.qty;
  },0);
  const discount=state.promo==="VELORA10" ? subtotal*.10 : 0;
  const discounted=subtotal-discount;
  const shipping=discounted===0 || discounted>=250 ? 0 : 18;
  return {subtotal,discount,shipping,total:discounted+shipping};
}

function renderCart(){
  const container=$("#cartItems");
  if(!state.cart.length){
    container.innerHTML=`<div class="empty-state">Your bag is currently empty.</div>`;
  } else {
    container.innerHTML=state.cart.map((item,index)=>{
      const p=products.find(x=>x.id===item.id);
      return `<div class="cart-item">
        <img src="${p.image}" alt="${p.name}">
        <div class="cart-copy">
          <h4>${p.name}</h4>
          <p>Size ${item.size} · ${money(p.price)}</p>
          <div class="qty">
            <button data-qty="${index}" data-change="-1">−</button>
            <span>${item.qty}</span>
            <button data-qty="${index}" data-change="1">+</button>
          </div>
          <button class="remove-link" data-remove="${index}">Remove</button>
        </div>
        <strong>${money(p.price*item.qty)}</strong>
      </div>`;
    }).join("");
  }

  const t=cartTotals();
  $("#cartSubtotal").textContent=money(t.subtotal);
  $("#shippingCost").textContent=t.shipping ? money(t.shipping) : "Complimentary";
  $("#cartTotal").textContent=money(t.total);
  $("#checkoutTotalLabel").textContent=money(t.total);

  const remaining=Math.max(250-(t.subtotal-t.discount),0);
  $("#shippingMessage").textContent=remaining>0 ? `Add ${money(remaining)} more for complimentary shipping.` : "Complimentary shipping unlocked.";
  $("#shippingBar").style.width=`${Math.min(((t.subtotal-t.discount)/250)*100,100)}%`;

  if(state.promo==="VELORA10"){
    $("#promoMessage").textContent=`VELORA10 applied — ${money(t.discount)} saved.`;
  }
}

function renderWishlist(){
  const container=$("#wishlistItems");
  if(!state.wishlist.length){
    container.innerHTML=`<div class="empty-state">You have not saved any pieces yet.</div>`;
    return;
  }
  container.innerHTML=state.wishlist.map(id=>{
    const p=products.find(x=>x.id===id);
    return `<div class="wishlist-item">
      <img src="${p.image}" alt="${p.name}">
      <div class="wishlist-copy">
        <h4>${p.name}</h4>
        <p>${p.category} · ${money(p.price)}</p>
        <button class="remove-link" data-wishlist-add="${p.id}">Add to bag</button>
      </div>
      <button class="remove-link" data-wishlist-remove="${p.id}">Remove</button>
    </div>`;
  }).join("");
}

function openProduct(id){
  const p=products.find(x=>x.id===id);
  state.modalProduct=p;
  state.selectedSize=p.sizes[0];
  $("#modalImage").src=p.image;
  $("#modalImage").alt=p.name;
  $("#modalCategory").textContent=p.category;
  $("#modalName").textContent=p.name;
  $("#modalPrice").textContent=money(p.price);
  $("#modalDescription").textContent=p.description;
  $("#modalSizes").innerHTML=p.sizes.map((s,i)=>`<button class="size-btn ${i===0?"active":""}" data-size="${s}">${s}</button>`).join("");
  $("#modalWishlist").textContent=state.wishlist.includes(p.id) ? "♥":"♡";
  openModal("productModal");
}

function searchProducts(query){
  const q=query.trim().toLowerCase();
  const results=q ? products.filter(p=>(p.name+" "+p.category+" "+p.material).toLowerCase().includes(q)) : [];
  $("#searchResults").innerHTML = !q ? `<p style="color:#777">Try “coat”, “shirt”, “wool” or “accessories”.</p>` :
    results.length ? results.slice(0,7).map(p=>`<button class="search-result" data-search-open="${p.id}"><span>${p.name}<br><small>${p.category} · ${p.material}</small></span><strong>${money(p.price)}</strong></button>`).join("")
    : `<p style="color:#777">No matching pieces found.</p>`;
}

const testimonials=[
  ["The restraint in the design makes every piece feel considered. Nothing feels excessive.","Maya R. — Copenhagen"],
  ["The coat is beautifully structured and surprisingly easy to wear. It feels timeless.","Ethan K. — London"],
  ["VELORA has the polish of luxury fashion without the noise. Exactly my style.","Sofia L. — Milan"]
];
function renderTestimonial(){
  $("#testimonialQuote").textContent=`“${testimonials[state.testimonial][0]}”`;
  $("#testimonialAuthor").textContent=testimonials[state.testimonial][1];
}

document.addEventListener("click",e=>{
  const view=e.target.closest("[data-view]");
  if(view) openProduct(Number(view.dataset.view));

  const add=e.target.closest("[data-add]");
  if(add) addToCart(Number(add.dataset.add));

  const wish=e.target.closest("[data-wishlist]");
  if(wish) toggleWishlist(Number(wish.dataset.wishlist));

  const qty=e.target.closest("[data-qty]");
  if(qty){
    const i=Number(qty.dataset.qty), change=Number(qty.dataset.change);
    state.cart[i].qty+=change;
    if(state.cart[i].qty<=0) state.cart.splice(i,1);
    saveState(); renderCart(); updateCounts();
  }

  const remove=e.target.closest("[data-remove]");
  if(remove){
    state.cart.splice(Number(remove.dataset.remove),1);
    saveState(); renderCart(); updateCounts();
  }

  const wRemove=e.target.closest("[data-wishlist-remove]");
  if(wRemove) toggleWishlist(Number(wRemove.dataset.wishlistRemove));

  const wAdd=e.target.closest("[data-wishlist-add]");
  if(wAdd){
    const id=Number(wAdd.dataset.wishlistAdd);
    addToCart(id);
  }

  const closeDrawer=e.target.closest("[data-close-drawer]");
  if(closeDrawer) closeDrawers();

  const modalClose=e.target.closest("[data-modal-close]");
  if(modalClose) closeModal(modalClose.dataset.modalClose);

  const size=e.target.closest("[data-size]");
  if(size){
    state.selectedSize=size.dataset.size;
    $$(".size-btn").forEach(b=>b.classList.remove("active"));
    size.classList.add("active");
  }

  const searchOpen=e.target.closest("[data-search-open]");
  if(searchOpen){
    $("#searchOverlay").classList.remove("active");
    openProduct(Number(searchOpen.dataset.searchOpen));
  }

  if(e.target.classList.contains("modal")) closeModal(e.target.id);
});

$("#categoryFilters").addEventListener("click",e=>{
  if(!e.target.matches(".filter-pill")) return;
  $$(".filter-pill").forEach(b=>b.classList.remove("active"));
  e.target.classList.add("active");
  state.category=e.target.dataset.category;
  renderProducts();
});
$("#sortSelect").addEventListener("change",e=>{state.sort=e.target.value;renderProducts()});

$("#cartBtn").addEventListener("click",()=>{renderCart();openDrawer("cartDrawer")});
$("#wishlistBtn").addEventListener("click",()=>{renderWishlist();openDrawer("wishlistDrawer")});
$("#drawerBackdrop").addEventListener("click",closeDrawers);

$("#searchBtn").addEventListener("click",()=>{
  $("#searchOverlay").classList.add("active");
  document.body.classList.add("no-scroll");
  setTimeout(()=>$("#globalSearch").focus(),100);
  searchProducts("");
});
$("#searchClose").addEventListener("click",()=>{
  $("#searchOverlay").classList.remove("active");
  document.body.classList.remove("no-scroll");
});
$("#globalSearch").addEventListener("input",e=>searchProducts(e.target.value));

$("#menuBtn").addEventListener("click",()=>{$("#mobileMenu").classList.add("active");document.body.classList.add("no-scroll")});
$("#mobileClose").addEventListener("click",()=>{$("#mobileMenu").classList.remove("active");document.body.classList.remove("no-scroll")});
$$(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>{$("#mobileMenu").classList.remove("active");document.body.classList.remove("no-scroll")}));

$("#closeAnnouncement").addEventListener("click",()=>{
  $(".announcement").style.display="none";
  $("#navbar").style.top="0";
});

window.addEventListener("scroll",()=>{
  $("#navbar").classList.toggle("scrolled",window.scrollY>90);
});

$("#modalAddToCart").addEventListener("click",()=>{
  if(state.modalProduct) addToCart(state.modalProduct.id,state.selectedSize);
});
$("#modalWishlist").addEventListener("click",()=>{
  if(!state.modalProduct) return;
  toggleWishlist(state.modalProduct.id);
  $("#modalWishlist").textContent=state.wishlist.includes(state.modalProduct.id) ? "♥":"♡";
});

$("#applyPromo").addEventListener("click",()=>{
  const code=$("#promoInput").value.trim().toUpperCase();
  if(code==="VELORA10"){
    state.promo=code; saveState(); renderCart(); toast("Promo code applied");
  } else {
    $("#promoMessage").textContent="Try ASTRA10 for this demo.";
  }
});

$("#checkoutBtn").addEventListener("click",()=>{
  if(!state.cart.length){toast("Your bag is empty");return;}
  closeDrawers(); renderCart(); openModal("checkoutModal");
});
$("#checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  const order=Math.floor(100000+Math.random()*900000);
  state.cart=[]; state.promo=""; saveState(); updateCounts(); renderCart();
  closeModal("checkoutModal");
  toast(`Demo order #${order} placed successfully`);
  e.target.reset();
});

$("#newsletterForm").addEventListener("submit",e=>{
  e.preventDefault();
  toast("Welcome to the VELORA private list");
  e.target.reset();
});

$("#sizeGuideBtn").addEventListener("click",()=>{
  $("#infoModalTitle").textContent="Size Guide";
  $("#infoModalBody").innerHTML=`<p>Use this simplified guide for the portfolio demo.</p><ul><li>XS — Chest 32–34 in</li><li>S — Chest 35–37 in</li><li>M — Chest 38–40 in</li><li>L — Chest 41–43 in</li><li>XL — Chest 44–46 in</li></ul>`;
  closeModal("productModal"); openModal("infoModal");
});
$("#storyBtn").addEventListener("click",()=>{
  $("#infoModalTitle").textContent="Our Values";
  $("#infoModalBody").innerHTML=`<p>VELORA is a fictional luxury label built as a portfolio concept. Its visual identity is based on restraint, longevity and editorial clarity.</p><p>The experience prioritizes thoughtful interaction, premium typography and a calm shopping journey rather than aggressive conversion patterns.</p>`;
  openModal("infoModal");
});

$("#heroLookbookBtn").addEventListener("click",()=>$("#lookbook").scrollIntoView({behavior:"smooth"}));

$("#prevTestimonial").addEventListener("click",()=>{state.testimonial=(state.testimonial-1+testimonials.length)%testimonials.length;renderTestimonial()});
$("#nextTestimonial").addEventListener("click",()=>{state.testimonial=(state.testimonial+1)%testimonials.length;renderTestimonial()});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add("visible")});
},{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));

document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    closeDrawers();
    $$(".modal.active").forEach(m=>closeModal(m.id));
    $("#searchOverlay").classList.remove("active");
    $("#mobileMenu").classList.remove("active");
    document.body.classList.remove("no-scroll");
  }
});

renderProducts();
renderCart();
renderWishlist();
updateCounts();
renderTestimonial();
