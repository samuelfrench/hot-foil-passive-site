(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))f(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const h of s.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&f(h)}).observe(document,{childList:!0,subtree:!0});function w(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function f(o){if(o.ep)return;o.ep=!0;const s=w(o);fetch(o.href,s)}})();const r={productName:"DieVault Repeat-Order Proof Pack",audience:"For print finishers, letterpress studios, stationery printers, and print brokers that need tighter control of stored dies and repeat jobs.",offer:"$99 static ZIP download",subhead:"A die custody, foil/sample pocket, repeat-order proof, die location, and revision log system built as ready-to-use shop paperwork.",proofPoint:"Track what was approved, where the die lives, what changed, and what has to ship with the next repeat order."},S={priceDisplay:"$99"},$={delivery:"static ZIP download"},d={checkout:{label:"Get the $99 pack"},leadMagnet:{label:"Download the audit sheet",href:"Free-Die-Library-Audit-Sheet.pdf"}},v=[{id:"xlsx-workbook",title:"XLSX Operations Workbook",format:"XLSX",summary:"A structured die library workbook for custody, proof history, location tracking, and repeat-order handoff.",assets:["Die Register","Customer Jobs","Foil & Sample Pockets","Repeat Proof Log","Die Location Map","Revision Log","Reorder Queue","Vendor Handoff"]},{id:"csv-templates",title:"CSV Import Templates",format:"CSV",summary:"Flat templates that mirror the workbook sheets for shops moving data out of older spreadsheets.",assets:["die-register-template.csv","customer-jobs-template.csv","foil-sample-pockets-template.csv","repeat-proof-log-template.csv","die-location-map-template.csv","revision-log-template.csv","reorder-queue-template.csv","vendor-handoff-template.csv"]},{id:"printable-pdfs",title:"Printable Shop Forms",format:"PDF",summary:"Counter and production-office paperwork for intake, pockets, repeat proofs, approvals, and vendor packets.",assets:["Die Intake Sheet","Die Envelope Face Sheet","Foil/Sample Pocket Insert","Repeat-Order Proof Checklist","Revision Approval Slip","Vendor Handoff Cover Sheet"]},{id:"label-sheets",title:"Shelf, Bin, and Envelope Labels",format:"PDF",summary:"Label sheets for physical die location control across shelves, drawers, customer envelopes, and vendor boxes.",assets:["Shelf/bin location labels","Die envelope ID labels","Foil/sample pocket labels"]},{id:"support-readme",title:"Support Boundary README",format:"TXT/PDF",summary:"Plain boundary language that keeps support focused on the static files and out of production advice.",assets:["README - What support covers","README - What the pack does not cover"]},{id:"quick-start",title:"Quick-Start Custody Checklist",format:"PDF",summary:"A short rollout checklist for assigning die IDs, attaching pockets, logging proofs, and mapping locations.",assets:["10-step die library setup checklist","First repeat-order audit pass"]}],g=[{id:"press settings",title:"No press settings",description:"No pressure, dwell, makeready, registration, setup, or production troubleshooting instructions.",soldAsSupport:!1},{id:"artwork/prepress",title:"No artwork/prepress",description:"No artwork setup, file preparation, imposition, plate setup, or customer art repair advice.",soldAsSupport:!1},{id:"die-material advice",title:"No die-material advice",description:"No recommendation on which die type, construction, supplier, or manufacturing process to choose.",soldAsSupport:!1},{id:"foil/material recommendations",title:"No foil/material recommendations",description:"No substrate, adhesive, swatch, finish, durability, color-match, or purchasing recommendations.",soldAsSupport:!1},{id:"IP/trademark review",title:"No IP/trademark review",description:"No copyright, logo ownership, licensing, brand-use, customer authorization, or legal review.",soldAsSupport:!1},{id:"storage-chemistry claims",title:"No storage-chemistry claims",description:"No claims about chemical compatibility, archival storage, corrosion prevention, or material aging.",soldAsSupport:!1},{id:"custom consulting",title:"No custom consulting",description:"No shop-specific setup, data import, production planning, process redesign, or one-off advisory work.",soldAsSupport:!1}],P={included:["download access","broken formulas","ZIP/package delivery","typos in static forms"],excluded:g.map(t=>t.id)},y=[{source:"OWOSSO Graphic Arts",sourceUrl:"https://www.owosso.com/",relevance:"Die suppliers publicly position embossing, debossing, foil, and print-finishing dies as repeatable shop assets that need organized custody."},{source:"St. Cloud Engraving",sourceUrl:"https://www.stcloudengraving.com/",relevance:"Custom engraved dies and plates for foil stamping and embossing show that die records are a persistent finishing workflow object."},{source:"Rio Grande Hot Foil Stamping Services",sourceUrl:"https://www.riogrande.com/hot-foil-stamping-services/",relevance:"Service pages distinguish new work from repeat orders, which supports a repeat-order proof and revision-log pack."},{source:"Master Graphic Services",sourceUrl:"https://www.mastergraphic.com/",relevance:"Print-finishing providers advertise foil, embossing, die-cutting, and complex dies as operational services with handoff risk."},{source:"DeCrevel Stamping and Embossing Dies",sourceUrl:"https://www.decrevel.com/",relevance:"Die makers serve commercial printers, print finishing trade shops, and designers, reinforcing the need for clean die library records."}],c=[{id:"workflow",eyebrow:"Custody workflow",title:"One static system for the repeat-order trail",intro:"DieVault keeps the admin layer tight: identify the die, attach the foil/sample pocket, record the repeat-order proof, map the die location, and log every revision.",items:[{title:"Die register",body:"Assign a die ID, customer, job family, stored status, and physical die location before the next order goes hunting through shelves or vendor boxes."},{title:"Foil/sample pocket",body:"Keep the sample, swatch note, approved proof reference, and envelope label together without turning the pack into material advice."},{title:"Repeat-order proof",body:"Record the proof file name, approval date, approver, job number, and exceptions so the next repeat order starts from the last approved record."},{title:"Revision log",body:"Capture what changed, who approved it, and whether the old die, proof, or pocket needs to be retired from active repeat use."}]},{id:"included-assets",eyebrow:"Inside the ZIP",title:"The paid pack is paperwork, labels, and spreadsheet control",intro:"The download is built for small shops that want a cleaner die library this week without adopting a SaaS account or asking customers to log in.",items:v.map(t=>({title:t.title,body:`${t.format}: ${t.summary}`}))},{id:"boundaries",eyebrow:"Support boundary",title:"Useful records without production advice",intro:"This is a static operations pack. Support is limited to download access, broken formulas, ZIP/package delivery, and typos in static forms.",items:g.map(t=>({title:t.title,body:t.description}))},{id:"market-evidence",eyebrow:"Why this exists",title:"Foil and embossing work creates durable records",intro:"The category has custom dies, sample pockets, repeat-order proof history, and physical location handoffs. DieVault sells the record system around those objects.",items:y.map(t=>({title:t.source,body:t.relevance}))},{id:"faq",eyebrow:"FAQ",title:"Straight answers before checkout",intro:"The offer stays passive: one paid ZIP, one public audit sheet, no accounts, no forms, and no mutable public endpoints.",items:[{title:"What do I get after checkout?",body:"A static ZIP with XLSX, CSV, PDF, label-sheet, README, and quick-start files for die custody and repeat-order proof control."},{title:"Is this a hosted system?",body:"No. It is a downloadable pack. There are no accounts, uploads, shared databases, or public endpoints that can change site content."},{title:"Can you customize it for my shop?",body:"No custom consulting is included. The pack is designed to be edited locally by the buyer inside their own files."},{title:"Does it tell us how to run a foil or embossing job?",body:"No. It tracks die location, repeat-order proof history, foil/sample pocket references, and revision log status only."}]}],k=document.querySelector("#app");if(!k)throw new Error("Missing #app mount point");const e=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"),m="#checkout-not-ready",b=t=>t.map(i=>`
        <article class="item-card">
          <h3>${e(i.title)}</h3>
          <p>${e(i.body)}</p>
        </article>
      `).join(""),a=c.find(t=>t.id==="workflow"),p=c.find(t=>t.id==="included-assets"),n=c.find(t=>t.id==="boundaries"),u=c.find(t=>t.id==="market-evidence"),l=c.find(t=>t.id==="faq");if(!a||!p||!n||!u||!l)throw new Error("Missing required page section content");k.innerHTML=`
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="kicker">Static product for print finishing operations</p>
      <h1 id="hero-title">${e(r.productName)}</h1>
      <p class="audience">${e(r.audience)}</p>
      <p class="subhead">${e(r.subhead)}</p>
      <div class="hero-actions" aria-label="Primary actions">
        <a class="button button-primary" href="${e(m)}">
          ${e(d.checkout.label)}
        </a>
        <a class="button button-secondary" href="${e(d.leadMagnet.href)}">
          ${e(d.leadMagnet.label)}
        </a>
      </div>
      <dl class="hero-facts" aria-label="Product facts">
        <div>
          <dt>Price</dt>
          <dd>${e(S.priceDisplay)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>${e($.delivery)}</dd>
        </div>
        <div>
          <dt>Accounts</dt>
          <dd>Not required</dd>
        </div>
      </dl>
    </div>
    <aside class="pack-board" aria-label="DieVault pack contents preview">
      <div class="board-topline">
        <span>DieVault</span>
        <strong>${e(r.offer)}</strong>
      </div>
      <div class="folder-stack">
        <div class="folder folder-register">
          <span>Die Register</span>
          <b>Location mapped</b>
        </div>
        <div class="folder folder-proof">
          <span>Repeat-Order Proof</span>
          <b>Approval captured</b>
        </div>
        <div class="folder folder-pocket">
          <span>Foil/Sample Pocket</span>
          <b>Swatch reference attached</b>
        </div>
      </div>
      <p>${e(r.proofPoint)}</p>
    </aside>
  </section>

  <section class="section section-tight" aria-labelledby="workflow-title">
    <div class="section-heading">
      <p class="kicker">${e(a.eyebrow)}</p>
      <h2 id="workflow-title">${e(a.title)}</h2>
      <p>${e(a.intro)}</p>
    </div>
    <div class="workflow-grid">
      ${a.items.map((t,i)=>`
            <article class="workflow-step">
              <span>${String(i+1).padStart(2,"0")}</span>
              <h3>${e(t.title)}</h3>
              <p>${e(t.body)}</p>
            </article>
          `).join("")}
    </div>
  </section>

  <section class="section assets-section" aria-labelledby="assets-title">
    <div class="section-heading">
      <p class="kicker">${e(p.eyebrow)}</p>
      <h2 id="assets-title">${e(p.title)}</h2>
      <p>${e(p.intro)}</p>
    </div>
    <div class="asset-table" role="list" aria-label="Included paid assets">
      ${v.map(t=>`
            <article class="asset-row" role="listitem">
              <div>
                <span class="asset-format">${e(t.format)}</span>
                <h3>${e(t.title)}</h3>
                <p>${e(t.summary)}</p>
              </div>
              <ul>
                ${t.assets.map(i=>`<li>${e(i)}</li>`).join("")}
              </ul>
            </article>
          `).join("")}
    </div>
  </section>

  <section class="section split-section" aria-labelledby="boundaries-title">
    <div class="section-heading">
      <p class="kicker">${e(n.eyebrow)}</p>
      <h2 id="boundaries-title">${e(n.title)}</h2>
      <p>${e(n.intro)}</p>
    </div>
    <div class="support-panel">
      <article>
        <h3>Included support</h3>
        <ul class="check-list">
          ${P.included.map(t=>`<li>${e(t)}</li>`).join("")}
        </ul>
      </article>
      <article>
        <h3>Excluded scope</h3>
        <div class="boundary-grid">${b(n.items)}</div>
      </article>
    </div>
  </section>

  <section class="section evidence-section" aria-labelledby="evidence-title">
    <div class="section-heading">
      <p class="kicker">${e(u.eyebrow)}</p>
      <h2 id="evidence-title">${e(u.title)}</h2>
      <p>${e(u.intro)}</p>
    </div>
    <div class="evidence-list">
      ${y.map(t=>`
            <article class="evidence-item">
              <h3>${e(t.source)}</h3>
              <p>${e(t.relevance)}</p>
              <a href="${e(t.sourceUrl)}" rel="noreferrer" target="_blank">
                Source
              </a>
            </article>
          `).join("")}
    </div>
  </section>

  <section class="section faq-section" aria-labelledby="faq-title">
    <div class="section-heading">
      <p class="kicker">${e(l.eyebrow)}</p>
      <h2 id="faq-title">${e(l.title)}</h2>
      <p>${e(l.intro)}</p>
    </div>
    <div class="faq-grid">${b(l.items)}</div>
  </section>

  <section class="closing-cta" aria-label="Checkout">
    <div>
      <p class="kicker">Ready when the checkout link is live</p>
      <h2>Static die-library pack</h2>
      <p>${e(r.offer)}. Static files only. No forms, accounts, or public write endpoints.</p>
    </div>
    <a class="button button-primary" href="${e(m)}">${e(d.checkout.label)}</a>
  </section>
`;
