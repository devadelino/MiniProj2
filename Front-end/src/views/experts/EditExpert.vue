<template>
  <section class="management-page">
    <div class="management-content">
      <ManagementPageTitle
        title="Gestão de Experts"
        subtitle="Consultar e gerir os especialistas científicos das espécies e famílias de animais."
      />
      <h2 class="management-form-heading">Editar especialista</h2>

      <div v-if="loading" class="text-center">A carregar especialista...</div>
      <ExpertForm
        v-else-if="expert"
        :key="expert._id"
        :expert="expert"
        :animals="animals"
        @submit="updateExpert"
      />
      <b-alert v-else show variant="danger">
        Não foi possível encontrar este especialista.
      </b-alert>
    </div>
  </section>
</template>

<script>
import ManagementPageTitle from "@/components/ManagementPageTitle.vue";
import ExpertForm from "@/components/ExpertForm.vue";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import { FETCH_EXPERT, EDIT_EXPERT } from "@/store/experts/expert.constants";
import { mapGetters } from "vuex";

export default {
  name: "EditExpert",
  components: { ManagementPageTitle, ExpertForm },
  data() {
    return {
      expert: null,
      animals: [],
      loading: true
    };
  },
  computed: {
    ...mapGetters("animal", ["getAnimals"])
  },
  methods: {
    async loadData() {
      try {
        const results = await Promise.all([
          this.$store.dispatch(`expert/${FETCH_EXPERT}`, this.$route.params.expertId),
          this.$store.dispatch(`animal/${FETCH_ANIMALS}`)
        ]);
        const source = results[0].body;
        this.expert = {
          ...source,
          animals: Array.isArray(source.animals)
            ? source.animals.map(animal =>
                animal && typeof animal === "object" ? animal._id : animal
              )
            : []
        };
        this.animals = this.getAnimals || [];
      } catch (error) {
        this.$alert(error.message, "Erro ao carregar especialista", "error");
      } finally {
        this.loading = false;
      }
    },
    async updateExpert(payload) {
      try {
        await this.$store.dispatch(`expert/${EDIT_EXPERT}`, {
          ...payload,
          _id: this.expert._id
        });
        this.$alert("Especialista atualizado com sucesso!", "Experts", "success");
        this.$router.push({ name: "listExperts" });
      } catch (error) {
        this.$alert(error.message, "Erro", "error");
      }
    }
  },
  created() {
    this.loadData();
  }
};
</script>