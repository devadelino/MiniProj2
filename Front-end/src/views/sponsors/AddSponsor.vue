<template>
  <section class="management-page">
    <div class="management-content">
      <ManagementPageTitle
        title="Gestão de Sponsors"
        subtitle="Consultar e gerir os patrocinadores associados aos animais."
      />
      <h2 class="management-form-heading">Adicionar patrocinador</h2>
      <SponsorForm :animals="animals" @submit="addSponsor" />
    </div>
  </section>
</template>

<script>
import ManagementPageTitle from "@/components/ManagementPageTitle.vue";
import SponsorForm from "@/components/SponsorForm.vue";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import { ADD_SPONSOR } from "@/store/sponsors/sponsor.constants";
import { mapGetters } from "vuex";

export default {
  name: "AddSponsor",
  components: { ManagementPageTitle, SponsorForm },
  data() {
    return { animals: [] };
  },
  computed: {
    ...mapGetters("animal", ["getAnimals"])
  },
  methods: {
    async fetchAnimals() {
      try {
        await this.$store.dispatch(`animal/${FETCH_ANIMALS}`);
        this.animals = this.getAnimals || [];
      } catch (error) {
        this.$alert(error.message, "Erro ao obter animais", "error");
      }
    },
    async addSponsor(payload) {
      try {
        await this.$store.dispatch(`sponsor/${ADD_SPONSOR}`, payload);
        this.$alert("Patrocinador adicionado com sucesso!", "Sponsors", "success");
        this.$router.push({ name: "listSponsors" });
      } catch (error) {
        this.$alert(error.message, "Erro", "error");
      }
    }
  },
  created() {
    this.fetchAnimals();
  }
};
</script>
