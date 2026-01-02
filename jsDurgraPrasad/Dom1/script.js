
const mainDiv = document.getElementsByClassName(main)
 function addPara()
 {
    const para = document.createElement('p');
     para.textContent="Hello Ajeet Kaise ho";
     mainDiv.appendChild(para);
 }

  function addImage()
 {
    const image = document.createElement('img');
     image.src= imgLink.value;
     image.height="20";
     mainDiv.appendChild(image);
 }
