<template>
  <section class="management-page">
    <div class="management-content">
      <ManagementPageTitle
        title="Gestão de Sponsors"
        subtitle="Consultar e gerir os patrocinadores associados aos animais."
      />
      <h2 class="management-form-heading">Detalhes do patrocinador</h2>

      <div v-if="loading" class="text-center">A carregar patrocinador...</div>
      <div v-else-if="sponsor" class="management-detail-card">
        <b-row>
          <b-col md="6">
            <p class="management-detail-label">Nome</p>
            <p class="management-detail-value">{{ sponsor.name || '—' }}</p>
          </b-col>
          <b-col md="6">
            <p class="management-detail-label">Email</p>
            <p class="management-detail-value">{{ sponsor.email || '—' }}</p>
          </b-col>
          <b-col md="6">
            <p class="management-detail-label">Website</p>
            <p class="management-detail-value">
              <a v-if="sponsor.website" :href="sponsor.website" target="_blank" rel="noopener noreferrer">
                {{ sponsor.website }}
              </a>
              <span v-else>—</span>
            </p>
          </b-col>
          <b-col md="6">
            <p class="management-detail-label">Logótipo (URL)</p>
            <p class="management-detail-value">{{ sponsor.logo || '—' }}</p>
          </b-col>
          <b-col cols="12">
            <p class="management-detail-label">Animais associados</p>
            <p class="management-detail-value">{{ animalNames(sponsor.animals) || '—' }}</p>
          </b-col>
          <b-col cols="12">
            <p class="management-detail-label">Descrição</p>
            <p class="management-detail-value">{{ sponsor.description || '—' }}</p>
          </b-col>
        </b-row>

        <div class="management-detail-footer">
          <b-button :to="{ name: 'listSponsors' }" class="management-btn-light">
            VOLTAR À LISTA
          </b-button>
          <b-button
            :to="{ name: 'editSponsor', params: { sponsorId: sponsor._id } }"
            class="management-btn-primary"
          >EDITAR</b-button>
        </div>
      </div>
      <b-alert v-else show variant="danger">
        Não foi possível encontrar este patrocinador.
      </b-alert>
    </div>
  </section>
</template>

<script>
import ManagementPageTitle from "@/components/ManagementPageTitle.vue";
import { FETCH_SPONSOR } from "@/store/sponsors/sponsor.constants";

export default {
  name: "ViewSponsor",
  components: { ManagementPageTitle },
  data() {
    return {
      sponsor: null,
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
        `sponsor/${FETCH_SPONSOR}`,
        this.$route.params.sponsorId
      );
      this.sponsor = response.body;
    } catch (error) {
      this.$alert(error.message, "Erro", "error");
    } finally {
      this.loading = false;
    }
  }
};
</script>
