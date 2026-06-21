let btnAfficher = document.getElementById("btnAfficher")
let btnConfirmer = document.getElementById("btnConfirmer")
let btnAnnuler = document.getElementById("btnAnnuler")
let formulaire = document.getElementById("formulaire")
let listeProduits = document.getElementById("listeProduits")
let recherche = document.getElementById("recherche")

let produits = [
  {
    id:1,
    nom:"Produit 1",
    description:"Description du produit 1",
    prix:"10",
    stock:0
  },
  {
    id:2,
    nom:"Produit 2",
    description:"Description du produit 2",
    prix:"15",
    stock:10
  }
]

function afficherProduits(){
  listeProduits.innerHTML = ""

  let texteRecherche = recherche.value.toLowerCase()

  let produitsFiltres = produits.filter(function(produit){
    return produit.nom.toLowerCase().includes(texteRecherche)
      || produit.description.toLowerCase().includes(texteRecherche)
      || produit.stock.toString().includes(texteRecherche)
  })

  produitsFiltres.forEach(function(produit){
  let article = document.createElement("article")

  if(produit.stock <= 0){
    article.classList.add("rupture")
  }

  article.innerHTML = `
    <h3>${produit.nom}</h3>
    <p>${produit.description}</p>
    <p>Prix : ${produit.prix}€</p>
    <p>Stock : ${produit.stock}</p>
    <button class="btnSupprimer" data-id="${produit.id}">Supprimer</button>
  `

  listeProduits.appendChild(article)
})

  let boutonsSupprimer = document.querySelectorAll(".btnSupprimer")

  boutonsSupprimer.forEach(function(bouton){
    bouton.addEventListener("click",function(){
      let id = Number(bouton.dataset.id)
      supprimerProduit(id)
    })
  })
}

function ajouterProduit(){
  let produit = {
    id:Date.now(),
    nom:document.getElementById("nom").value,
    description:document.getElementById("description").value,
    prix:document.getElementById("prix").value,
    stock:document.getElementById("stock").value
  }

  produits.push(produit)

  document.getElementById("nom").value = ""
  document.getElementById("description").value = ""
  document.getElementById("prix").value = ""
  document.getElementById("stock").value = ""

  formulaire.classList.add("cache")

  afficherProduits()
}

function supprimerProduit(id){
  produits = produits.filter(function(produit){
    return produit.id !== id
  })

  afficherProduits()
}

btnAfficher.addEventListener("click",function(){
  formulaire.classList.remove("cache")
})

btnAnnuler.addEventListener("click",function(){
  formulaire.classList.add("cache")
})

btnConfirmer.addEventListener("click",function(){
  ajouterProduit()
})

recherche.addEventListener("input",function(){
  afficherProduits()
})

afficherProduits()