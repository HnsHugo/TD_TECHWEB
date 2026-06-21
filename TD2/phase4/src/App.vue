<script>
export default{
  data(){
    return{
      afficherForm:false,
      recherche:"",
      nouveauProduit:{nom:"",description:"",prix:"",stock:""},
      produits:[
        {id:1,nom:"Produit 1",description:"Description du produit 1",prix:"10",stock:0},
        {id:2,nom:"Produit 2",description:"Description du produit 2",prix:"15",stock:10}
      ]
    }
  },

  computed:{
    produitsFiltres(){
      let txt = this.recherche.toLowerCase()

      return this.produits.filter(p =>
        p.nom.toLowerCase().includes(txt)
        || p.description.toLowerCase().includes(txt)
        || p.stock.toString().includes(txt)
      )
    }
  },

  methods:{
    ajouterProduit(){
      this.produits.push({
        id:Date.now(),
        nom:this.nouveauProduit.nom,
        description:this.nouveauProduit.description,
        prix:this.nouveauProduit.prix,
        stock:Number(this.nouveauProduit.stock)
      })

      this.nouveauProduit = {nom:"",description:"",prix:"",stock:""}
      this.afficherForm = false
    },

    supprimerProduit(id){
      this.produits = this.produits.filter(p => p.id !== id)
    }
  }
}
</script>

<template>
  <header class = "header">
    <div class = "header-center">
      <h1>Gestionnaire de stock</h1>
      <nav>
        <input v-model = "recherche" type = "search" placeholder = "Rechercher un produit">
        <button type = "button">Rechercher</button>
      </nav>
    </div>

    <div class = "header-right">
      <button class = "btn" @click = "afficherForm = true">Ajouter un produit</button>
    </div>
  </header>

  <div v-if = "afficherForm" id = "formulaire">
    <h2>Nouveau produit</h2>

    <input v-model = "nouveauProduit.nom" type = "text" placeholder = "Nom du produit">
    <input v-model = "nouveauProduit.description" type = "text" placeholder = "Description du produit">
    <input v-model = "nouveauProduit.prix" type = "text" placeholder = "Prix du produit">
    <input v-model = "nouveauProduit.stock" type = "number" placeholder = "Stock du produit">

    <button @click = "ajouterProduit">Confirmer</button>
    <button @click = "afficherForm = false">Annuler</button>
  </div>

  <section id = "listeProduits">
    <article
      v-for = "produit in produitsFiltres"
      :key = "produit.id"
      :class = "{rupture:produit.stock <= 0}"
    >
      <h3>{{ produit.nom }}</h3>
      <p>{{ produit.description }}</p>
      <p>Prix : {{ produit.prix }}€</p>
      <p>Stock : {{ produit.stock }}</p>

      <p v-if = "produit.stock <= 0" class = "texte-rupture">Rupture de stock</p>

      <button class = "btnSupprimer" @click = "supprimerProduit(produit.id)">Supprimer</button>
    </article>
  </section>
</template>

<style src = "./assets/style2.css"></style>