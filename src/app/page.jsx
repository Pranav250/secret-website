<!doctype html>
<html lang="mr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>राधाकृष्ण नृत्य पथक - ४० वा वर्धापन दिन</title>

    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: "Noto Sans Devanagari", Mangal, sans-serif;
        background: #19002d;
        color: white;
      }

      /* FIRST PAGE */

      #frontPage {
        width: 100%;
        min-height: 100vh;
        min-height: 100svh;
        background: linear-gradient(135deg, #24003f, #650078);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 10px;
        gap: 15px;
      }

      .banner {
        width: 100%;
        height: auto;
        max-width: 100%;
        max-height: calc(100svh - 90px);
        object-fit: contain;
        object-position: center;
        display: block;
        border-radius: 8px;
        box-shadow: 0 5px 25px rgba(0, 0, 0, 0.6);
      }

      /* NEXT BUTTON */

      .nextButton {
        padding: 16px 30px;
        width: 90%;
        max-width: 380px;
        border: 3px solid #fff0ad;
        border-radius: 50px;
        background: linear-gradient(135deg, #fff2a8, #ffbd35, #ffe78a);
        color: #57002e;
        font-size: 18px;
        font-weight: 900;
        cursor: pointer;
        box-shadow:
          0 0 10px #ffd700,
          0 0 25px #ffcc33,
          0 0 45px rgba(255, 215, 0, 0.7);
        animation: buttonGlow 1.5s infinite alternate;
        transition: 0.3s;
      }

      .nextButton:hover {
        transform: scale(1.08);
        background: linear-gradient(135deg, #ffffff, #ffd65c);
        box-shadow:
          0 0 20px #fff,
          0 0 45px #ffd700;
      }

      @keyframes buttonGlow {
        from {
          box-shadow:
            0 0 10px #ffd700,
            0 0 20px #ffcc33;
          transform: scale(1);
        }
        to {
          box-shadow:
            0 0 20px #fff0a0,
            0 0 40px #ffd700,
            0 0 60px #ff9900;
          transform: scale(1.04);
        }
      }

      /* SECOND PAGE */

      #secondPage {
        display: none;
        min-height: 100vh;
        background: linear-gradient(160deg, #17002f, #51006d, #17002f);
      }

      /* HEADER */

      header {
        text-align: center;
        padding: 55px 15px;
        background: radial-gradient(circle, #72008a, #21003b);
      }

      /* LOGOS WITH TITLE */

      .title-with-logos {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        padding: 10px;
        width: 100%;
      }

      .title-with-logos img {
        width: 75px;
        height: 75px;
        object-fit: contain;
        border-radius: 50%;
        background: white;
        border: 2px solid #ffdf85;
        flex-shrink: 0;
      }

      .title-with-logos h1 {
        color: #ffdf85;
        font-size: 30px;
        margin: 0;
        text-align: center;
      }

      header h2 {
        color: white;
        font-size: 25px;
        margin-top: 15px;
      }

      header p {
        color: #ffe4a1;
        margin-top: 15px;
      }

      /* SECTIONS */

      section {
        padding: 45px 20px;
        text-align: center;
      }

      section h2 {
        color: #ffdf85;
        margin-bottom: 20px;
        font-size: 28px;
      }

      .message {
        font-size: 18px;
        line-height: 2;
        max-width: 700px;
        margin: auto;
      }

      /* EVENT DETAILS */

      .details {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
        max-width: 600px;
        margin: 25px auto;
      }

      .card {
        padding: 20px 10px;
        border: 1px solid #ffd875;
        border-radius: 15px;
        background: rgba(255, 255, 255, 0.08);
      }

      .card span {
        display: block;
        font-size: 28px;
        margin-bottom: 10px;
      }

      .card h3 {
        color: #ffdf85;
        font-size: 17px;
      }

      .card p {
        margin-top: 8px;
      }

      /* LOCATION SECTION */

      .location-section {
        max-width: 750px;
        margin: auto;
      }

      .location-text {
        font-size: 17px;
        line-height: 1.9;
        margin-bottom: 20px;
      }

      .map-frame {
        width: 100%;
        height: 300px;
        border: 2px solid #ffdf85;
        border-radius: 15px;
        display: block;
      }

      /* MAP BUTTON */

      .map-btn {
        display: block;
        width: 90%;
        max-width: 350px;
        margin: 20px auto;
        padding: 15px 18px;
        border: 2px solid #fff0ad;
        border-radius: 40px;
        background: linear-gradient(135deg, #ffdf85, #ffbd35);
        color: #57002e;
        font-size: 17px;
        font-weight: 900;
        text-decoration: none;
        cursor: pointer;
        box-shadow:
          0 0 12px #ffd700,
          0 0 25px rgba(255, 215, 0, 0.4);
        transition: 0.3s;
      }

      .map-btn:hover {
        transform: scale(1.04);
        box-shadow: 0 0 20px #ffd700;
      }

      /* HIGHLIGHTED MEMORIES BUTTON */

      /* WHATSAPP INVITATION SHARE BUTTON */
      .whatsapp-share-btn {
        display: block;
        width: 90%;
        max-width: 380px;
        margin: 22px auto;
        padding: 16px 20px;
        border: 2px solid #b8f5c5;
        border-radius: 45px;
        background: linear-gradient(135deg, #25d366, #128c4a);
        color: #ffffff;
        font-size: 18px;
        font-weight: 900;
        text-align: center;
        cursor: pointer;
        box-shadow: 0 0 14px rgba(37, 211, 102, 0.55);
        transition: 0.3s;
      }

      .whatsapp-share-btn:hover {
        transform: scale(1.04);
        box-shadow: 0 0 22px rgba(37, 211, 102, 0.8);
      }

      .memories-btn {
        display: block;
        width: 90%;
        max-width: 340px;
        margin: 0 auto 30px;
        padding: 16px 25px;

        border: 3px solid #ffffff;
        border-radius: 50px;

        background: linear-gradient(135deg, #fff2a8, #ffbd35, #ffe78a);
        color: #57002e;

        font-size: 19px;
        font-weight: 900;
        cursor: pointer;

        box-shadow:
          0 0 12px #ffd700,
          0 0 25px #ffcc33,
          0 0 40px rgba(255, 215, 0, 0.7);

        animation: memoriesGlow 1.5s infinite alternate;
        transition: 0.3s;
      }

      .memories-btn:hover {
        transform: scale(1.06);
        box-shadow:
          0 0 20px #fff0a0,
          0 0 45px #ffd700;
      }

      @keyframes memoriesGlow {
        from {
          box-shadow:
            0 0 10px #ffd700,
            0 0 20px #ffcc33;
          transform: scale(1);
        }
        to {
          box-shadow:
            0 0 20px #fff0a0,
            0 0 40px #ffd700,
            0 0 55px #ff9900;
          transform: scale(1.04);
        }
      }

      .memories-page-header {
        text-align: center;
        padding: 30px 15px 15px;
        background: radial-gradient(circle, #72008a, #21003b);
      }
      .back-to-invite {
        display: inline-block;
        margin: 18px auto 0;
        padding: 11px 22px;
        border: 2px solid #fff0ad;
        border-radius: 30px;
        background: linear-gradient(135deg, #fff2a8, #ffbd35);
        color: #57002e;
        font-weight: 900;
        font-size: 16px;
        cursor: pointer;
      }

      /* PHOTO GALLERY */
      #memoriesPage {
        display: none;
        min-height: 100vh;
        padding-bottom: 30px;
        background: linear-gradient(160deg, #17002f, #51006d, #17002f);
      }

      #memoriesSection {
        display: block;
        max-width: 1100px;
        margin: 10px auto 35px;
        padding: 35px 20px;
        background: linear-gradient(135deg, #36004f, #710078);
        border: 2px solid #ffdf85;
        border-radius: 20px;
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.25);
      }

      #memoriesSection h2 {
        color: #ffdf85;
      }
      .memory-message {
        font-size: 17px;
        line-height: 2;
        max-width: 700px;
        margin: 0 auto 24px;
      }
      .gallery-viewport {
        overflow: hidden;
        width: 100%;
      }
      .gallery-track {
        display: flex;
        width: 100%;
        transition: transform 0.8s ease;
      }
      .memory-page {
        flex: 0 0 100%;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
        padding: 5px;
      }
      .memory-card {
        min-width: 0;
        border: 2px solid #ffdf85;
        border-radius: 14px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.09);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.25);
        cursor: pointer;
        transition:
          transform 0.25s ease,
          box-shadow 0.25s ease;
      }
      .memory-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 0 18px rgba(255, 215, 0, 0.45);
      }
      .memory-photo-wrap {
        height: 210px;
        background: linear-gradient(135deg, #4b1761, #230039);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .memory-photo-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .photo-placeholder {
        padding: 12px;
        color: #ffe7a5;
        line-height: 1.8;
      }
      .memory-year {
        padding: 11px 8px;
        color: #ffdf85;
        font-size: 17px;
        font-weight: 800;
      }
      .gallery-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
        margin-top: 20px;
      }
      .gallery-arrow,
      .lightbox-arrow,
      .lightbox-close {
        border: 1px solid #fff0ad;
        background: linear-gradient(135deg, #fff2a8, #ffbd35);
        color: #57002e;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 0 12px rgba(255, 215, 0, 0.45);
      }
      .gallery-arrow {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        font-size: 22px;
      }
      .gallery-dots {
        display: flex;
        gap: 9px;
        align-items: center;
      }
      .gallery-dot {
        width: 11px;
        height: 11px;
        border-radius: 50%;
        border: 1px solid #ffdf85;
        background: transparent;
        cursor: pointer;
        padding: 0;
      }
      .gallery-dot.active {
        background: #ffdf85;
      }
      .gallery-hint {
        color: #ffe4a1;
        font-size: 13px;
        margin-top: 13px;
      }

      /* NEXT EVENT BUTTON AND PAGE */
      .next-event-btn {
        display: block;
        width: 90%;
        max-width: 430px;
        margin: 32px auto 10px;
        padding: 16px 20px;
        border: 3px solid #fff0ad;
        border-radius: 50px;
        background: linear-gradient(135deg, #fff2a8, #ffbd35, #ffe78a);
        color: #57002e;
        font-size: 18px;
        font-weight: 900;
        cursor: pointer;
        box-shadow:
          0 0 12px #ffd700,
          0 0 30px #ffcc33;
        animation: memoriesGlow 1.5s infinite alternate;
        transition: 0.3s;
      }

      .next-event-btn:hover {
        transform: scale(1.05);
        box-shadow:
          0 0 20px #fff0a0,
          0 0 45px #ffd700;
      }

      #nextEventPage {
        display: none;
        min-height: 100vh;
        padding-bottom: 35px;
        background: linear-gradient(160deg, #17002f, #51006d, #17002f);
        text-align: center;
      }

      .event-banner {
        display: block;
        width: 95%;
        max-width: 1000px;
        height: auto;
        margin: 25px auto;
        border: 2px solid #ffdf85;
        border-radius: 15px;
        box-shadow: 0 0 22px rgba(255, 215, 0, 0.3);
      }

      .event-back-btn {
        display: inline-block;
        margin: 18px auto;
        padding: 12px 22px;
        border: 2px solid #fff0ad;
        border-radius: 30px;
        background: linear-gradient(135deg, #fff2a8, #ffbd35);
        color: #57002e;
        font-weight: 900;
        font-size: 16px;
        cursor: pointer;
      }

      @media screen and (max-width: 600px) {
        .next-event-btn {
          font-size: 16px;
          padding: 14px 15px;
        }
        .event-banner {
          width: 96%;
        }
      }

      /* PHOTO LIGHTBOX */
      .lightbox {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(8, 0, 15, 0.94);
        align-items: center;
        justify-content: center;
        padding: 55px 65px 35px;
      }
      .lightbox.open {
        display: flex;
      }
      .lightbox-content {
        max-width: min(1000px, 90vw);
        max-height: 82vh;
        text-align: center;
      }
      .lightbox-content img {
        max-width: 100%;
        max-height: 74vh;
        object-fit: contain;
        border: 2px solid #ffdf85;
        border-radius: 12px;
        box-shadow: 0 0 25px rgba(255, 215, 0, 0.25);
      }
      .lightbox-caption {
        color: #ffdf85;
        font-size: 19px;
        font-weight: 800;
        margin-top: 12px;
      }
      .lightbox-close {
        position: absolute;
        top: 18px;
        right: 22px;
        width: 43px;
        height: 43px;
        border-radius: 50%;
        font-size: 24px;
      }
      .lightbox-arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 45px;
        height: 55px;
        border-radius: 12px;
        font-size: 27px;
      }
      .lightbox-prev {
        left: 12px;
      }
      .lightbox-next {
        right: 12px;
      }
      body.lightbox-open {
        overflow: hidden;
      }

      /* FOOTER */

      footer {
        padding: 30px 15px;
        text-align: center;
        background: #10001f;
        color: #ffe4a1;
        line-height: 2;
      }

      /* MOBILE RESPONSIVE */

      @media screen and (max-width: 600px) {
        #frontPage {
          width: 100%;
          min-height: 100svh;
          padding: 8px 5px;
          justify-content: center;
          gap: 15px;
        }

        .banner {
          width: 100%;
          height: auto;
          max-height: none;
          object-fit: contain;
          border-radius: 4px;
        }

        .nextButton {
          width: 90%;
          max-width: 320px;
          padding: 14px 15px;
          font-size: 16px;
        }

        header {
          padding: 40px 8px;
        }

        .title-with-logos {
          gap: 6px;
          padding: 5px 0;
        }

        .title-with-logos img {
          width: 48px;
          height: 48px;
        }

        .title-with-logos h1 {
          font-size: 19px;
        }

        header h2 {
          font-size: 21px;
        }

        section {
          padding: 40px 15px;
        }

        section h2 {
          font-size: 24px;
        }

        .message {
          font-size: 16px;
        }

        .details {
          gap: 10px;
        }

        .card {
          padding: 16px 5px;
        }

        .card h3 {
          font-size: 14px;
        }

        .card p {
          font-size: 14px;
        }

        .map-frame {
          height: 260px;
        }

        .map-btn {
          font-size: 15px;
        }

        .memories-btn {
          font-size: 17px;
          padding: 14px 15px;
        }
        #memoriesSection {
          padding: 28px 10px;
          margin-left: 8px;
          margin-right: 8px;
        }
        .memories-page-header {
          padding: 25px 8px 12px;
        }
        .back-to-invite {
          font-size: 14px;
          padding: 10px 16px;
        }
        .memory-page {
          gap: 9px;
        }
        .memory-photo-wrap {
          height: 145px;
        }
        .memory-year {
          font-size: 14px;
          padding: 9px 4px;
        }
        .lightbox {
          padding: 60px 48px 25px;
        }
        .lightbox-arrow {
          width: 36px;
          height: 48px;
        }
        .lightbox-prev {
          left: 5px;
        }
        .lightbox-next {
          right: 5px;
        }
      }
      @media screen and (max-width: 420px) {
        .memory-page {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .memory-photo-wrap {
          height: 125px;
        }
      }

      @media screen and (max-width: 360px) {
        .title-with-logos {
          gap: 4px;
        }

        .title-with-logos img {
          width: 40px;
          height: 40px;
        }

        .title-with-logos h1 {
          font-size: 17px;
        }
      }
    </style>
  </head>

  <body>
    <!-- FIRST PAGE - BANNER -->

    <div id="frontPage">
      <img src="./banner.png" alt="Radha Krishna Invitation" class="banner" />

      <button class="nextButton" onclick="goNext()">
        कार्यक्रमाची माहिती पाहण्यासाठी येथे क्लिक करा ➜
      </button>
    </div>

    <!-- SECOND PAGE -->

    <div id="secondPage">
      <!-- HEADER WITH TWO LOGOS -->

      <header>
        <div class="title-with-logos">
          <img src="./logo1.jpeg" alt="RK Logo" />

          <h1>राधाकृष्ण नृत्य पथक</h1>

          <img src="./logo2.jpeg" alt="Radha Krishna Logo" />
        </div>

        <h2>४० वा वर्धापन दिन सोहळा</h2>

        <p>🙏 सस्नेह निमंत्रण 🙏</p>
      </header>

      <!-- INVITATION MESSAGE -->

      <section>
        <h2>💐 हार्दिक स्वागत 💐</h2>

        <p class="message">
          राधाकृष्ण नृत्य पथकाच्या ४० व्या वर्धापन दिनानिमित्त आयोजित केलेल्या
          या आनंदमय सोहळ्यास आपण सहकुटुंब, सहपरिवार उपस्थित राहून कार्यक्रमाची
          शोभा वाढवावी, ही नम्र विनंती.

          <br /><br />

          आपली उपस्थिती हीच आमच्यासाठी अनमोल भेट! ❤️
        </p>
      </section>

      <!-- EVENT DETAILS -->

      <section>
        <h2>🎉 कार्यक्रमाची माहिती</h2>

        <div class="details">
          <div class="card">
            <span>📅</span>
            <h3>दिनांक</h3>
            <p>२६ डिसेंबर २०२६</p>
          </div>

          <div class="card">
            <span>🕙</span>
            <h3>वेळ</h3>
            <p>सकाळी १०:०० वाजता</p>
          </div>

          <div class="card">
            <span>📍</span>
            <h3>ठिकाण</h3>
            <p>कोतवाल रेवाडी</p>
          </div>

          <div class="card">
            <span>🏡</span>
            <h3>तालुका व जिल्हा</h3>
            <p>पोलादपूर, रायगड</p>
          </div>
        </div>
      </section>

      <!-- GOOGLE MAP LOCATION -->

      <section class="location-section">
        <!-- HIGHLIGHTED MEMORIES BUTTON ON TOP -->

        <button class="memories-btn" onclick="showMemories()">
          📸 जुन्या आठवणी पाहण्यासाठी येथे क्लिक करा
        </button>

        <h2>📍 कार्यक्रमाचे ठिकाण</h2>

        <p class="location-text">
          कोतवाल (रेववाडी), पोलादपूर,<br />
          जिल्हा रायगड, महाराष्ट्र
        </p>

        <!-- SATELLITE MAP -->

        <iframe
          class="map-frame"
          src="https://maps.google.com/maps?q=17.8998088,73.4916714&t=k&z=18&output=embed"
          width="100%"
          height="300"
          style="border: 0; border-radius: 15px"
          allowfullscreen
          loading="lazy"
        >
        </iframe>

        <a
          class="map-btn"
          href="https://www.google.com/maps/dir/?api=1&destination=17.8998088,73.4916714"
          target="_blank"
          rel="noopener noreferrer"
        >
          📍 Google Map वर ठिकाण पहा
        </a>

        <button
          class="whatsapp-share-btn"
          type="button"
          onclick="shareInvitationOnWhatsApp()"
        >
          💚 WhatsApp वर निमंत्रण पाठवा
        </button>
      </section>

      <!-- FOOTER -->

      <footer>
        <p>🙏 आपले सहर्ष स्वागत आहे 🙏</p>
        <p>राधाकृष्ण नृत्य पथक</p>
        <p>४० वर्षांची गौरवशाली परंपरा ❤️</p>
      </footer>
    </div>

    <!-- SEPARATE MEMORIES PAGE -->
    <div id="memoriesPage">
      <header class="memories-page-header">
        <div class="title-with-logos">
          <img src="./logo1.jpeg" alt="RK Logo" />
          <h1>राधाकृष्ण नृत्य पथक</h1>
          <img src="./logo2.jpeg" alt="Radha Krishna Logo" />
        </div>
        <h2>४० वर्षांच्या आठवणी</h2>
        <button class="back-to-invite" onclick="backToInvitation()">
          ← कार्यक्रमाच्या माहितीकडे परत जा
        </button>
      </header>

      <!-- MEMORIES PHOTO GALLERY -->
      <section id="memoriesSection">
        <h2>🌸 आठवणींचा सुंदर प्रवास 🌸</h2>
        <p class="memory-message">
          ४० वर्षांचा हा प्रवास म्हणजे प्रेम, कला, संस्कृती आणि असंख्य सुंदर
          आठवणींचा अनमोल ठेवा आहे.
        </p>

        <div class="gallery-viewport">
          <div class="gallery-track" id="galleryTrack"></div>
        </div>
        <div class="gallery-controls">
          <button
            class="gallery-arrow"
            onclick="changeGallery(-1)"
            aria-label="मागील फोटो"
          >
            ❮
          </button>
          <div class="gallery-dots" id="galleryDots"></div>
          <button
            class="gallery-arrow"
            onclick="changeGallery(1)"
            aria-label="पुढील फोटो"
          >
            ❯
          </button>
        </div>
        <p class="gallery-hint">
          ✨ राधाकृष्ण नृत्य पथक - ४० वा वर्धापन दिन ✨
        </p>

        <button class="next-event-btn" onclick="showNextEvent()">
          🏆 महासंग्रामाची भव्य तयारी… पुढे पाहा!
        </button>
      </section>
    </div>

    <!-- NEXT EVENT BANNER PAGE -->
    <div id="nextEventPage">
      <header class="memories-page-header">
        <div class="title-with-logos">
          <img src="./logo1.jpeg" alt="RK Logo" />
          <h1>राधाकृष्ण नृत्य पथक</h1>
          <img src="./logo2.jpeg" alt="Radha Krishna Logo" />
        </div>
        <h2>🏆 जंगी सामना 🏆</h2>
        <button class="event-back-btn" onclick="backToMemories()">
          ← आठवणींच्या पेजवर परत जा
        </button>
      </header>

      <section>
        <h2>🔥 महासंग्रामाची भव्य तयारी! 🔥</h2>
        <img
          class="event-banner"
          src="./samana-banner.jpg"
          alt="जंगी सामन्याचा बॅनर"
          onerror="
            this.style.display = 'none';
            document.getElementById('bannerMissing').style.display = 'block';
          "
        />
        <p
          id="bannerMissing"
          style="display: none; color: #ffe4a1; line-height: 2"
        >
          बॅनर दिसण्यासाठी samana-banner.jpg ही फाइल index.html च्या त्याच
          फोल्डरमध्ये ठेवा.
        </p>
      </section>
    </div>

    <!-- PHOTO FULL-SCREEN VIEW -->
    <div
      class="lightbox"
      id="photoLightbox"
      onclick="closeLightbox(event)"
      aria-label="फोटो मोठ्या आकारात"
    >
      <button
        class="lightbox-close"
        onclick="closeLightbox()"
        aria-label="बंद करा"
      >
        ×
      </button>
      <button
        class="lightbox-arrow lightbox-prev"
        onclick="stepLightbox(-1, event)"
        aria-label="मागील फोटो"
      >
        ❮
      </button>
      <div class="lightbox-content" onclick="event.stopPropagation()">
        <img id="lightboxImage" src="" alt="मोठा फोटो" />
        <div class="lightbox-caption" id="lightboxCaption"></div>
      </div>
      <button
        class="lightbox-arrow lightbox-next"
        onclick="stepLightbox(1, event)"
        aria-label="पुढील फोटो"
      >
        ❯
      </button>
    </div>

    <!-- JAVASCRIPT -->

    <script>
      // २० फोटो: memories फोल्डरमध्ये photo1.jpg ते photo20.jpg या नावांनी ठेवा.
      // प्रत्येक फोटोचे वर्ष खालील years यादीत बदला.
      const years = [
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
        "वर्ष नमूद करा",
      ];

      const memoryPhotos = Array.from({ length: 20 }, (_, index) => ({
        src: `./memories/photo${index + 1}.jpg`,
        year: years[index],
        number: index + 1,
      }));

      let galleryIndex = 0;
      let galleryTimer = null;
      let lightboxIndex = 0;

      async function shareInvitationOnWhatsApp() {
        const websiteLink = window.location.href.split("#")[0];

        const message =
          "🙏 सस्नेह निमंत्रण 🙏\n\n" +
          "राधाकृष्ण नृत्य पथकाचा ४० वा वर्धापन दिन.\n\n" +
          "📅 दिनांक: २६ डिसेंबर २०२६\n\n" +
          "🕙 वेळ: सकाळी १०:०० वाजता\n\n" +
          "📍 ठिकाण: कोतवाल रेवाडी, पोलादपूर, रायगड.\n\n" +
          "🌐 संपूर्ण निमंत्रण पाहण्यासाठी वेबसाइटला भेट द्या:\n" +
          websiteLink;

        try {
          const response = await fetch("./banner.png");
          if (!response.ok)
            throw new Error("Banner image could not be loaded.");

          const imageBlob = await response.blob();
          const bannerFile = new File(
            [imageBlob],
            "radhakrishna-invitation.png",
            {
              type: imageBlob.type || "image/png",
            },
          );

          // Share image and invitation text together. On supported phones,
          // WhatsApp receives the image with the message as its caption.
          if (
            navigator.share &&
            navigator.canShare &&
            navigator.canShare({ files: [bannerFile] })
          ) {
            await navigator.share({
              files: [bannerFile],
              title: "राधाकृष्ण नृत्य पथक - ४० वा वर्धापन दिन",
              text: message,
            });
            return;
          }

          throw new Error(
            "This browser does not support sharing an image and text together.",
          );
        } catch (error) {
          if (error && error.name === "AbortError") return;

          // Fallback: open WhatsApp with the clickable text/link and download
          // the banner separately because wa.me cannot attach an image file.
          const downloadLink = document.createElement("a");
          downloadLink.href = "./banner.png";
          downloadLink.download = "radhakrishna-invitation.png";
          document.body.appendChild(downloadLink);
          downloadLink.click();
          downloadLink.remove();

          window.open(
            "https://wa.me/?text=" + encodeURIComponent(message),
            "_blank",
            "noopener,noreferrer",
          );

          alert(
            "या ब्राउझरमध्ये फोटो आणि मेसेज एकत्र पाठवण्याची सुविधा उपलब्ध नाही. बॅनर डाउनलोड झाला आहे; WhatsApp मध्ये तो फोटो मेसेजसोबत जोडा.",
          );
        }
      }

      function showNextEvent() {
        document.getElementById("memoriesPage").style.display = "none";
        document.getElementById("nextEventPage").style.display = "block";
        if (galleryTimer) {
          clearInterval(galleryTimer);
          galleryTimer = null;
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function backToMemories() {
        document.getElementById("nextEventPage").style.display = "none";
        document.getElementById("memoriesPage").style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
        startGalleryAutoSlide();
      }

      function buildGallery() {
        const track = document.getElementById("galleryTrack");
        track.innerHTML = "";

        // एका स्लाइडमध्ये ३ फोटो; २० फोटो असल्यामुळे एकूण ७ स्लाइड होतील.
        for (let i = 0; i < memoryPhotos.length; i += 3) {
          const page = document.createElement("div");
          page.className = "memory-page";

          memoryPhotos.slice(i, i + 3).forEach((photo) => {
            const card = document.createElement("div");
            card.className = "memory-card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", `फोटो ${photo.number} मोठा पाहा`);
            card.addEventListener("click", () =>
              openLightbox(photo.number - 1),
            );
            card.addEventListener("keydown", (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(photo.number - 1);
              }
            });

            const wrap = document.createElement("div");
            wrap.className = "memory-photo-wrap";

            const img = document.createElement("img");
            img.src = photo.src;
            img.alt = `आठवणींचा फोटो ${photo.number}`;
            img.loading = "lazy";
            img.onerror = function () {
              this.style.display = "none";
              const error = document.createElement("div");
              error.className = "photo-placeholder";
              error.textContent = `फोटो सापडला नाही: photo${photo.number}.jpg`;
              wrap.appendChild(error);
            };

            const year = document.createElement("div");
            year.className = "memory-year";
            year.textContent = `वर्ष : ${photo.year}`;

            wrap.appendChild(img);
            card.appendChild(wrap);
            card.appendChild(year);
            page.appendChild(card);
          });

          track.appendChild(page);
        }

        buildGalleryDots();
        updateGallery();
      }

      function goNext() {
        document.getElementById("frontPage").style.display = "none";
        document.getElementById("secondPage").style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function showMemories() {
        document.getElementById("secondPage").style.display = "none";
        document.getElementById("memoriesPage").style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
        startGalleryAutoSlide();
      }

      function backToInvitation() {
        document.getElementById("memoriesPage").style.display = "none";
        document.getElementById("secondPage").style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function updateGallery() {
        const track = document.getElementById("galleryTrack");
        track.style.transform = `translateX(-${galleryIndex * 100}%)`;
        document.querySelectorAll(".gallery-dot").forEach((dot, index) => {
          dot.classList.toggle("active", index === galleryIndex);
        });
      }

      function buildGalleryDots() {
        const dots = document.getElementById("galleryDots");
        const pages = document.querySelectorAll(".memory-page").length;
        dots.innerHTML = "";

        for (let i = 0; i < pages; i++) {
          const dot = document.createElement("button");
          dot.className = "gallery-dot";
          dot.type = "button";
          dot.setAttribute("aria-label", `फोटो स्लाइड ${i + 1}`);
          dot.addEventListener("click", () => {
            galleryIndex = i;
            updateGallery();
            restartGalleryAutoSlide();
          });
          dots.appendChild(dot);
        }
      }

      function updateGallery() {
        const track = document.getElementById("galleryTrack");
        track.style.transform = `translateX(-${galleryIndex * 100}%)`;
        document.querySelectorAll(".gallery-dot").forEach((dot, index) => {
          dot.classList.toggle("active", index === galleryIndex);
        });
      }

      function changeGallery(direction) {
        const pages = document.querySelectorAll(".memory-page").length;
        galleryIndex = (galleryIndex + direction + pages) % pages;
        updateGallery();
        restartGalleryAutoSlide();
      }

      function startGalleryAutoSlide() {
        if (galleryTimer) return;
        galleryTimer = setInterval(() => {
          const pages = document.querySelectorAll(".memory-page").length;
          galleryIndex = (galleryIndex + 1) % pages;
          updateGallery();
        }, 10000);
      }

      function restartGalleryAutoSlide() {
        if (galleryTimer) clearInterval(galleryTimer);
        galleryTimer = null;
        startGalleryAutoSlide();
      }

      function openLightbox(index) {
        lightboxIndex = index;
        updateLightbox();
        document.getElementById("photoLightbox").classList.add("open");
        document.body.classList.add("lightbox-open");
      }

      function updateLightbox() {
        const photo = memoryPhotos[lightboxIndex];
        const image = document.getElementById("lightboxImage");
        image.src = photo.src;
        image.alt = `आठवणींचा फोटो - ${photo.year}`;
        document.getElementById("lightboxCaption").textContent =
          `वर्ष : ${photo.year}`;
      }

      function stepLightbox(direction, event) {
        if (event) event.stopPropagation();
        lightboxIndex =
          (lightboxIndex + direction + memoryPhotos.length) %
          memoryPhotos.length;
        updateLightbox();
      }

      function closeLightbox(event) {
        if (event && event.target !== document.getElementById("photoLightbox"))
          return;
        document.getElementById("photoLightbox").classList.remove("open");
        document.body.classList.remove("lightbox-open");
      }

      document.addEventListener("keydown", (event) => {
        const lightbox = document.getElementById("photoLightbox");
        if (!lightbox.classList.contains("open")) return;
        if (event.key === "ArrowRight") stepLightbox(1);
        if (event.key === "ArrowLeft") stepLightbox(-1);
        if (event.key === "Escape") closeLightbox();
      });

      buildGallery();
    </script>
  </body>
</html>
