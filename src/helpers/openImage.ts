export const openImage = (unit: string, imagesPath: string[], title: string) => {
  
  const imagesUrl = imagesPath.map(path => `/data/${unit}/img/${path}`);

  const imagesContainer = document.createElement('div');

  imagesUrl.forEach((url, i) => {
    const img = document.createElement('img');
    img.src = url;
    img.alt = `Imagen ${i + 1}`;
    imagesContainer.appendChild(img);
  });

  const windowFeatures = `
    width=1200,
    height=850,
    top=100,
    left=100,
    resizable=yes,
    scrollbars=yes,
    status=no,
    toolbar=no,
    menubar=no,
    location=no
  `;

  const newWindow = window.open('', '_blank', windowFeatures);

  if (newWindow) {
    newWindow.document.writeln(`
      <html>
        <head>
          <title>Vista de imagen</title>
          <style>
            body {
              font-family: sans-serif;
              margin: 0;
              padding: 20px;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: flex-start;
              min-height: 100vh;
              background-color: #f5f5f5;
            }

            h1 {
              font-size: 24px;
              margin-bottom: 20px;
              text-align: center;
            }

            .images-container {
              display: grid;
              gap: 20px;
              width: 95%;
              justify-content: center;
            }

            .images-container.single {
              display: flex;
              justify-content: center;
              align-items: center;
              flex-grow: 1;
            }

            .images-container.grid {
              grid-template-columns: repeat(2, 1fr);
            }

            img {
              width: 100%;
              height: auto;
              border-radius: 8px;
              box-shadow: 0 0 12px rgba(0, 0, 0, 0.3);
              object-fit: contain;
              background: white;
            }
          </style>
        </head>
        <body>
          <h1>${title}</h1>
        </body>
      </html>
    `);

    newWindow.document.close();

    imagesContainer.classList.add('images-container');
    if (imagesUrl.length > 1) {
      imagesContainer.classList.add('grid');
    } else {
      imagesContainer.classList.add('single');
    }

    newWindow.document.body.appendChild(imagesContainer);
  } else {
    console.error('No se pudo abrir la nueva ventana (bloqueada por el navegador).');
  }
};
