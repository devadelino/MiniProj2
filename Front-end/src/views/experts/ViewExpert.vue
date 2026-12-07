<template>
  <section class="management-page">
    <div class="management-content">
      <ManagementPageTitle
        title="Gestão de Experts"
        subtitle="Consultar e gerir os especialistas científicos das espécies e famílias de animais."
      />
      <h2 class="management-form-heading">Detalhes do especialista</h2>

      <div v-if="loading" class="text-center">A carregar especialista...</div>
      <div v-else-if="expert" class="management-detail-card">
        <b-row>
          <b-col md="6">
            <p class="management-detail-label">Nome</p>
            <p class="management-detail-value">{{ expert.name || '—' }}</p>
          </b-col>
          <b-col md="6">
            <p class="management-detail-label">Email</p>
            <p class="management-detail-value">{{ expert.email || '—' }}</p>
          </b-col>
          <b-col md="6">
            <p class="management-detail-label">Instituição</p>
            <p class="management-detail-value">{{ expert.institution || '—' }}</p>
          </b-col>
          <b-col md="6">
            <p class="management-detail-label">Especialidade científica</p>
            <p class="management-detail-value">{{ expert.specialty || '—' }}</p>
          </b-col>
          <b-col md="6">
            <p class="management-detail-label">Espécie ou família</p>
            <p class="management-detail-value">{{ expert.speciesOrFamily || '—' }}</p>
          </b-col>
          <b-col md="6">
            <p class="management-detail-label">Fotografia (URL)</p>
            <p class="management-detail-value">{{ expert.photo || '—' }}</p>
          </b-col>
          <b-col cols="12">
            <p class="management-detail-label">Animais relacionados</p>
            <p class="management-detail-value">{{ animalNames(expert.animals) || '—' }}</p>
          </b-col>
          <b-col cols="12">
            <p class="management-detail-label">Biografia</p>
            <p class="management-detail-value">{{ expert.biography || '—' }}</p>
          </b-col>
        </b-row>

        <div class="management-detail-footer">
          <b-button :to="{ name: 'listExperts' }" class="management-btn-light">
            VOLTAR À LISTA
          </b-button>
          <b-button
            :to="{ name: 'editExpert', params: { expertId: expert._id } }"
            class="management-btn-primary"
          >EDITAR</b-button>
        </div>
      </div>
      <b-alert v-else show variant="danger">
        Não foi possível encontrar este especialista.
      </b-alert>
    </div>
  </section>
</template>

<script>
import ManagementPageTitle from "@/components/ManagementPageTitle.vue";
import { FETCH_EXPERT } from "@/store/experts/expert.constants";

export default {
  name: "ViewExpert",
  components: { ManagementPageTitle },
  data() {
    return {
      expert: null,
      loading: true
    };
  },
  methods: {
    animalNames(animals) {
      if (!Array.isArray(animals)) return "";
      return animals
        .map(animal => (animal && typeof animal === "object" ? animal.name : ""))
        .filter(Boolean)
        .join(", ");
    }
  },
  async created() {
    try {
      const response = await this.$store.dispatch(
        `expert/${FETCH_EXPERT}`,
        this.$route.params.expertId
      );
      this.expert = response.body;
    } catch (error) {
      this.$alert(error.message, "Erro", "error");
    } finally {
      this.loading = false;
    }
  }
};
</script>