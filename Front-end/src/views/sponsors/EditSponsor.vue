<template>
  <section class="management-page">
    <div class="management-content">
      <ManagementPageTitle
        title="Gestão de Sponsors"
        subtitle="Consultar e gerir os patrocinadores associados aos animais."
      />
      <h2 class="management-form-heading">Editar patrocinador</h2>

      <div v-if="loading" class="text-center">A carregar patrocinador...</div>
      <SponsorForm
        v-else-if="sponsor"
        :key="sponsor._id"
        :sponsor="sponsor"
        :animals="animals"
        :is-edit="true"
        @submit="updateSponsor"
      />
      <b-alert v-else show variant="danger">
        Não foi possível encontrar este patrocinador.
      </b-alert>
    </div>
  </section>
</template>

<script>
import ManagementPageTitle from "@/components/ManagementPageTitle.vue";
import SponsorForm from "@/components/SponsorForm.vue";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import {
  FETCH_SPONSOR,
  EDIT_SPONSOR
} from "@/store/sponsors/sponsor.constants";
import { mapGetters } from "vuex";

export default {
  name: "EditSponsor",
  components: { ManagementPageTitle, SponsorForm },
  data() {
    return {
      sponsor: null,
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
          this.$store.dispatch(`sponsor/${FETCH_SPONSOR}`, this.$route.params.sponsorId),
          this.$store.dispatch(`animal/${FETCH_ANIMALS}`)
        ]);
        const source = results[0].body;
        this.sponsor = {
          ...source,
          animals: Array.isArray(source.animals)
            ? source.animals.map(animal =>
                animal && typeof animal === "object" ? animal._id : animal
              )
            : []
        };
        this.animals = this.getAnimals || [];
      } catch (error) {
        this.$alert(error.message, "Erro ao carregar patrocinador", "error");
      } finally {
        this.loading = false;
      }
    },
    async updateSponsor(payload) {
      try {
        await this.$store.dispatch(`sponsor/${EDIT_SPONSOR}`, {
          ...payload,
          _id: this.sponsor._id
        });
        this.$alert("Patrocinador atualizado com sucesso!", "Sponsors", "success");
        this.$router.push({ name: "listSponsors" });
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
