<template>
  <section class="management-page">
    <div class="management-content">
      <ManagementPageTitle
        title="Gestão de Experts"
        subtitle="Consultar e gerir os especialistas científicos das espécies e famílias de animais."
      />
      <h2 class="management-form-heading">Adicionar especialista</h2>
      <ExpertForm :animals="animals" @submit="addExpert" />
    </div>
  </section>
</template>

<script>
import ManagementPageTitle from "@/components/ManagementPageTitle.vue";
import ExpertForm from "@/components/ExpertForm.vue";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import { ADD_EXPERT } from "@/store/experts/expert.constants";
import { mapGetters } from "vuex";

export default {
  name: "AddExpert",
  components: { ManagementPageTitle, ExpertForm },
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
    async addExpert(payload) {
      try {
        await this.$store.dispatch(`expert/${ADD_EXPERT}`, payload);
        this.$alert("Especialista adicionado com sucesso!", "Experts", "success");
        this.$router.push({ name: "listExperts" });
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