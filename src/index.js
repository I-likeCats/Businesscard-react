
/* instagram.addEventListener("click", (e) => {
  e.preventDefault();
  alert(`I don't have a ${element} account yet! Feel free to reach out via email instead.`);
  }); */
  
  
setTimeout(() => {
  const twitter = document.getElementById("twitter");
  const linkedin = document.getElementById("linkedin");
  const facebook = document.getElementById("facebook");
  const instagram = document.getElementById("instagram");

  const array = [twitter, linkedin, facebook, instagram];
  for (let index = 0; index < array.length; index++) {
    const element = array[index];
    /* if (!element) continue; */
  
    element.addEventListener("click", (e) => {
      e.preventDefault();
      const name = element.id.charAt(0).toUpperCase() + element.id.slice(1);
      const article = name === "Instagram" ? "an" : "a";
      alert(`I don't have ${article} ${name} account yet! Feel free to reach out via email instead.`);
    });
  };
}, 1);


/* alert("hello") */