// Cadastro das UBS. pos identifica o estabelecimento; territory é a referência territorial do relatório.
const units = [
  {
    "name": "UBS ANTONIO ARRUDA",
    "district": "I",
    "area": "JOSÉ PINHEIRO",
    "assessed": 12,
    "doses": 7,
    "id": "5933900",
    "pos": [
      -7.21932,
      -35.869851
    ],
    "address": "Rua Severino de Branco, S/N - José Pinheiro",
    "territory": [
      -7.21932,
      -35.869851
    ],
    "scope": "ponto",
    "polygon": "José Pinheiro",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS ANTONIO MESQUITA DE ALMEIDA",
    "district": "I",
    "area": "MONTE CASTELO",
    "assessed": 11,
    "doses": 3,
    "id": "5116465",
    "pos": [
      -7.218528,
      -35.865987
    ],
    "address": "Rua Prof. Hortêncio Ribeiro, 478 – Monte Castelo",
    "territory": [
      -7.218528,
      -35.865987
    ],
    "scope": "ponto",
    "polygon": "Monte Castelo",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS CAMPOS SALES",
    "district": "I",
    "area": "JOSÉ PINHEIRO",
    "assessed": 15,
    "doses": 9,
    "id": "5116457",
    "pos": [
      -7.227306,
      -35.872218
    ],
    "address": "Rua Campos Sales, S/N - José Pinheiro",
    "territory": [
      -7.227306,
      -35.872218
    ],
    "scope": "ponto",
    "polygon": "José Pinheiro",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS FRANCISCO BRASILEIRO",
    "district": "I",
    "area": "JOSÉ PINHEIRO",
    "assessed": 26,
    "doses": 10,
    "id": "2362384",
    "pos": [
      -7.222431,
      -35.86874
    ],
    "address": "Rua Sargento Edson Sales, S/N - José Pinheiro",
    "territory": [
      -7.222431,
      -35.86874
    ],
    "scope": "ponto",
    "polygon": "José Pinheiro",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS HORACINA DE ALMEIDA",
    "district": "I",
    "area": "MONTE CASTELO",
    "assessed": 32,
    "doses": 16,
    "id": "2595443",
    "pos": [
      -7.218611,
      -35.865829
    ],
    "address": "Rua Abdedon Licarião, S/N – Monte Castelo",
    "territory": [
      -7.218611,
      -35.865829
    ],
    "scope": "ponto",
    "polygon": "Monte Castelo",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS JARDIM TAVARES",
    "district": "I",
    "area": "ALTO BRANCO",
    "assessed": 23,
    "doses": 10,
    "id": "2362333",
    "pos": [
      -7.206914,
      -35.876901
    ],
    "address": "Rua: Conselheiro Paulo Araújo Soares, 498 - Alto Branco",
    "territory": [
      -7.206914,
      -35.876901
    ],
    "scope": "ponto",
    "polygon": "Alto Branco",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS PADRE HACHID",
    "district": "I",
    "area": "GLÓRIA",
    "assessed": 53,
    "doses": 33,
    "id": "3537013",
    "pos": [
      -7.212677,
      -35.858072
    ],
    "address": "Rua Francisco Antonio Nascimento, S/N - Glória",
    "territory": [
      -7.212677,
      -35.858072
    ],
    "scope": "ponto",
    "polygon": "Castelo Branco",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS PLINIO LEMOS",
    "district": "I",
    "area": "JOSÉ PINHEIRO",
    "assessed": 14,
    "doses": 8,
    "id": "5116449",
    "pos": [
      -7.21932,
      -35.869851
    ],
    "address": "Rua Severino de Branco, S/N - José Pinheiro",
    "territory": [
      -7.21932,
      -35.869851
    ],
    "scope": "ponto",
    "polygon": "José Pinheiro",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS TOTA AGRA",
    "district": "I",
    "area": "JOSÉ PINHEIRO",
    "assessed": 25,
    "doses": 11,
    "id": "2362708",
    "pos": [
      -7.223683,
      -35.865287
    ],
    "address": "Rua José Adelino da Melo, S/N – José Pinheiro",
    "territory": [
      -7.223683,
      -35.865287
    ],
    "scope": "ponto",
    "polygon": "José Pinheiro",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS WESLEY CARIRY TARGINO",
    "district": "I",
    "area": "NOVA BRASÍLIA",
    "assessed": 18,
    "doses": 16,
    "id": "2595478",
    "pos": [
      -7.218682,
      -35.860081
    ],
    "address": "Rua Juiz Orlando Tejo, 30 - Nova Brasília",
    "territory": [
      -7.218682,
      -35.860081
    ],
    "scope": "ponto",
    "polygon": "Nova Brasília",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS ADALBERTO CESAR",
    "district": "II",
    "area": "PEDREGAL",
    "assessed": 50,
    "doses": 27,
    "id": "2362325",
    "pos": [
      -7.221596,
      -35.908011
    ],
    "address": "Rua Nilton Paiva Fernandes S/N - Pedregal",
    "territory": [
      -7.221596,
      -35.908011
    ],
    "scope": "ponto",
    "polygon": "Pedregal",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS ADRIANA BEZERRA CARVALHO",
    "district": "II",
    "area": "SANTA ROSA",
    "assessed": 40,
    "doses": 21,
    "id": "2362317",
    "pos": [
      -7.233345,
      -35.902279
    ],
    "address": "Rua do Sol, 810 - Santa Rosa",
    "territory": [
      -7.233345,
      -35.902279
    ],
    "scope": "ponto",
    "polygon": "Santa Rosa",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS ALICE MARIA RODRIGUES",
    "district": "II",
    "area": "SÃO JOSÉ",
    "assessed": 0,
    "doses": 0,
    "id": "4237943",
    "pos": [
      -7.226468,
      -35.896432
    ],
    "address": "Rua Castro Pinto, 261 - São José",
    "territory": [
      -7.226468,
      -35.896432
    ],
    "scope": "ponto",
    "polygon": "São José",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS BELA VISTA",
    "district": "II",
    "area": "BELA VISTA",
    "assessed": 6,
    "doses": 2,
    "id": "9338403",
    "pos": [
      -7.217415,
      -35.900939
    ],
    "address": "Rua Pedro II, S/N - Bela Vista",
    "territory": [
      -7.217415,
      -35.900939
    ],
    "scope": "ponto",
    "polygon": "Bela Vista",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS BODOCONGO",
    "district": "II",
    "area": "BODOCONGÓ",
    "assessed": 30,
    "doses": 13,
    "id": "5116279",
    "pos": [
      -7.217199,
      -35.920763
    ],
    "address": "Rua Florípedes Coutinho S/N – Bodocongó",
    "territory": [
      -7.217199,
      -35.920763
    ],
    "scope": "ponto",
    "polygon": "Bodocongó",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS EDUARDO RAMOS",
    "district": "II",
    "area": "CENTENÁRIO",
    "assessed": 6,
    "doses": 4,
    "id": "9352880",
    "pos": [
      -7.228693,
      -35.901784
    ],
    "address": "Rua Ladislau Rodrigues de Souza, 428 - Centenário",
    "territory": [
      -7.228693,
      -35.901784
    ],
    "scope": "ponto",
    "polygon": "Centenário",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS HINDEMBURGO NUNES DE FIGUEIREDO",
    "district": "II",
    "area": "RAMADINHA",
    "assessed": 54,
    "doses": 15,
    "id": "2595400",
    "pos": [
      -7.226578,
      -35.925892
    ],
    "address": "Rua Joaquim Amorim Júnior, 941 - Bodocongó/Ramadinha",
    "territory": [
      -7.2184895000000004,
      -35.92838043528222
    ],
    "scope": "bairro",
    "polygon": "Malvinas",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS JARDIM QUARENTA",
    "district": "II",
    "area": "JARDIM QUARENTA",
    "assessed": 15,
    "doses": 6,
    "id": "5968976",
    "pos": [
      -7.239011,
      -35.901544
    ],
    "address": "Av. Juscelino Kubitschek 233 - Velame",
    "territory": [
      -7.239011,
      -35.901544
    ],
    "scope": "ponto",
    "polygon": "Jardim Quarenta",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS JOÃO RIQUE",
    "district": "II",
    "area": "BODOCONGÓ",
    "assessed": 28,
    "doses": 16,
    "id": "2362392",
    "pos": [
      -7.22436,
      -35.917943
    ],
    "address": "Rua Cantor Paulo Sergio S/N - Bodocongó",
    "territory": [
      -7.22436,
      -35.917943
    ],
    "scope": "ponto",
    "polygon": "Bodocongó",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS MALVINAS V",
    "district": "II",
    "area": "MALVINAS",
    "assessed": 25,
    "doses": 12,
    "id": "6045340",
    "pos": [
      -7.230839,
      -35.92312
    ],
    "address": "Rua José Zacarias da Costa, 504 - Malvinas",
    "territory": [
      -7.230839,
      -35.92312
    ],
    "scope": "ponto",
    "polygon": "Malvinas",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS MARIA MARQUES DINIZ",
    "district": "II",
    "area": "RAMADINHA",
    "assessed": 12,
    "doses": 6,
    "id": "4430301",
    "pos": [
      -7.218784,
      -35.927055
    ],
    "address": "Rua Brasilina Gervasio, 82 - Ramadinha",
    "territory": [
      -7.218784,
      -35.927055
    ],
    "scope": "ponto",
    "polygon": "Ramadinha",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS QUARENTA",
    "district": "II",
    "area": "QUARENTA",
    "assessed": 16,
    "doses": 11,
    "id": "9387935",
    "pos": [
      -7.233345,
      -35.902279
    ],
    "address": "Rua do Sol, 810 - Santa Rosa",
    "territory": [
      -7.232200000000001,
      -35.89813976563108
    ],
    "scope": "bairro",
    "polygon": "Santa Rosa",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS RAIMUNDO CARNEIRO",
    "district": "II",
    "area": "PEDREGAL",
    "assessed": 37,
    "doses": 13,
    "id": "2595419",
    "pos": [
      -7.226706,
      -35.910828
    ],
    "address": "Rua Reginaldo Cavalcante S/N - Pedregal",
    "territory": [
      -7.2232215,
      -35.90814409241972
    ],
    "scope": "bairro",
    "polygon": "Centenário",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS RICARDO AMORIM GUEDES",
    "district": "II",
    "area": "MALVINAS",
    "assessed": 33,
    "doses": 15,
    "id": "2677725",
    "pos": [
      -7.231791,
      -35.929848
    ],
    "address": "Rua Pinta Marinha Santiago S/n  -  Malvinas",
    "territory": [
      -7.231791,
      -35.929848
    ],
    "scope": "ponto",
    "polygon": "Malvinas",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS ARAXÁ",
    "district": "III",
    "area": "JEREMIAS",
    "assessed": 12,
    "doses": 10,
    "id": "5053188",
    "pos": [
      -7.202493,
      -35.899808
    ],
    "address": "Rua Prof. Euripedes Gomes da Cruz, S/N - Jeremias",
    "territory": [
      -7.202493,
      -35.899808
    ],
    "scope": "ponto",
    "polygon": "Jeremias",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS BONALD FILHO",
    "district": "III",
    "area": "MONTE SANTO",
    "assessed": 18,
    "doses": 7,
    "id": "2595370",
    "pos": [
      -7.211641,
      -35.900688
    ],
    "address": "Rua Antonieta Cavalcante S/N - Monte Santo",
    "territory": [
      -7.211641,
      -35.900688
    ],
    "scope": "ponto",
    "polygon": "Monte Santo",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS CONCEIÇÃO",
    "district": "III",
    "area": "CONCEIÇÃO",
    "assessed": 3,
    "doses": 0,
    "id": "2792737",
    "pos": [
      -7.207856,
      -35.886169
    ],
    "address": "Rua Franklin Araújo, S/N – Alto Branco (prédio compartilhado com a UBS Rosa Mística)",
    "territory": [
      -7.2106405,
      -35.88714442439674
    ],
    "scope": "bairro",
    "polygon": "Alto Branco",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS INACIO MAYER",
    "district": "III",
    "area": "JEREMIAS",
    "assessed": 13,
    "doses": 6,
    "id": "2362341",
    "pos": [
      -7.205271,
      -35.901001
    ],
    "address": "Rua Antonio Soares da Silva S/N - Jeremias",
    "territory": [
      -7.205271,
      -35.901001
    ],
    "scope": "ponto",
    "polygon": "Jeremias",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS JARDIM CONTINENTAL",
    "district": "III",
    "area": "JARDIM CONTINENTAL",
    "assessed": 17,
    "doses": 9,
    "id": "2362732",
    "pos": [
      -7.196054,
      -35.893286
    ],
    "address": "Rua Antonio A. de Lima, 297 - Jardim Continental",
    "territory": [
      -7.196054,
      -35.893286
    ],
    "scope": "ponto",
    "polygon": "Jardim Continental",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS JEREMIAS II",
    "district": "III",
    "area": "JEREMIAS",
    "assessed": 17,
    "doses": 6,
    "id": "5053226",
    "pos": [
      -7.206247,
      -35.897155
    ],
    "address": "Rua São Benedito, S/N - Jeremias",
    "territory": [
      -7.206247,
      -35.897155
    ],
    "scope": "ponto",
    "polygon": "Jeremias",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS JOCEL FECHINE",
    "district": "III",
    "area": "CUITÉS",
    "assessed": 15,
    "doses": 8,
    "id": "2362716",
    "pos": [
      -7.185928,
      -35.904941
    ],
    "address": "Rua Bruxelas S/N - Cuités",
    "territory": [
      -7.185928,
      -35.904941
    ],
    "scope": "ponto",
    "polygon": "Cuités",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS MONTE SANTO",
    "district": "III",
    "area": "MONTE SANTO",
    "assessed": 17,
    "doses": 9,
    "id": "5053242",
    "pos": [
      -7.208297,
      -35.899761
    ],
    "address": "Rua Agripino Diniz, 58 - Jeremias",
    "territory": [
      -7.2121215,
      -35.90023101645593
    ],
    "scope": "bairro",
    "polygon": "Jeremias",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS NAÇÕES",
    "district": "III",
    "area": "NAÇÕES",
    "assessed": 20,
    "doses": 12,
    "id": "9352929",
    "pos": null,
    "address": "Rua Adalto Travassos Moura, 332 - Nações",
    "territory": [
      -7.191324,
      -35.87847356616052
    ],
    "scope": "bairro",
    "polygon": "",
    "locationNote": "A posição cadastral no Centro foi descartada. O endereço do prédio ainda precisa de confirmação."
  },
  {
    "name": "UBS NOVO ARAXÁ",
    "district": "III",
    "area": "ARAXÁ",
    "assessed": 19,
    "doses": 10,
    "id": "9352937",
    "pos": [
      -7.205242,
      -35.901212
    ],
    "address": "Rua Antonio Soares da Silva S/N - Jeremias",
    "territory": [
      -7.2018845,
      -35.907095553852706
    ],
    "scope": "bairro",
    "polygon": "Jeremias",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS PALMEIRA",
    "district": "III",
    "area": "PALMEIRA",
    "assessed": 9,
    "doses": 5,
    "id": "9352945",
    "pos": [
      -7.211473,
      -35.896662
    ],
    "address": "Rua Sinhazinha de Oliveira, 403 - Palmeira",
    "territory": [
      -7.211473,
      -35.896662
    ],
    "scope": "ponto",
    "polygon": "Palmeira",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS ROSA MISTICA",
    "district": "III",
    "area": "ALTO BRANCO",
    "assessed": 4,
    "doses": 4,
    "id": "2362740",
    "pos": [
      -7.207955,
      -35.886281
    ],
    "address": "Rua Franklin Araújo, S/N - Alto Branco",
    "territory": [
      -7.207955,
      -35.886281
    ],
    "scope": "ponto",
    "polygon": "Alto Branco",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS ANTONIO VIRGILIO BRASILEIRO SILVA",
    "district": "IV",
    "area": "ALUÍZIO CAMPOS",
    "assessed": 9,
    "doses": 2,
    "id": "2792753",
    "pos": [
      -7.296024,
      -35.879681
    ],
    "address": "Rua Ronaldo Cunha Lima S/N – Aluízio Campos",
    "territory": [
      -7.296024,
      -35.879681
    ],
    "scope": "ponto",
    "polygon": "Aluízio Campos",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS CRISOSTOMO LUCENA",
    "district": "IV",
    "area": "ALUÍZIO CAMPOS",
    "assessed": 58,
    "doses": 15,
    "id": "2595451",
    "pos": [
      -7.28838,
      -35.88373
    ],
    "address": "Rua José Cursino Siqueira S/N - Aluízio Campos",
    "territory": [
      -7.28838,
      -35.88373
    ],
    "scope": "ponto",
    "polygon": "Aluízio Campos",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": " UBS ESTAÇÃO VELHA",
    "district": "IV",
    "area": "ESTAÇÃO VELHA",
    "assessed": 25,
    "doses": 12,
    "id": "5491215",
    "pos": [
      -7.231668,
      -35.885367
    ],
    "address": "Rua Goias, 90 - Estação Velha",
    "territory": [
      -7.231668,
      -35.885367
    ],
    "scope": "ponto",
    "polygon": "Estação Velha",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS GALANTE",
    "district": "IV",
    "area": "GALANTE",
    "assessed": 66,
    "doses": 25,
    "id": "5053129",
    "pos": [
      -7.307018,
      -35.784459
    ],
    "address": "Rua Antônio Silva S/N – Galante",
    "territory": [
      -7.307018,
      -35.784459
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS JOSÉ AURINO DE BARROS FILHO",
    "district": "IV",
    "area": "CATOLÉ",
    "assessed": 28,
    "doses": 14,
    "id": "2595435",
    "pos": [
      -7.231118,
      -35.879518
    ],
    "address": "Rua João  Benoni de Andrade, S/N - Catolé",
    "territory": [
      -7.231118,
      -35.879518
    ],
    "scope": "ponto",
    "polygon": "Catolé",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS JOSÉ BEZERRA PIMENTEL",
    "district": "IV",
    "area": "SANDRA CAVALCANTE",
    "assessed": 13,
    "doses": 9,
    "id": "2978296",
    "pos": [
      -7.243384,
      -35.876947
    ],
    "address": "Rua Professor Cloves de Oliveira, 173 - Sandra Cavalcante",
    "territory": [
      -7.243384,
      -35.876947
    ],
    "scope": "ponto",
    "polygon": "Sandra Cavalcante",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS LIBERDADE III",
    "district": "IV",
    "area": "LIBERDADE",
    "assessed": 16,
    "doses": 11,
    "id": "9352910",
    "pos": [
      -7.230809,
      -35.890466
    ],
    "address": "Rua São Paulo, 173 - Liberdade",
    "territory": [
      -7.230809,
      -35.890466
    ],
    "scope": "ponto",
    "polygon": "Liberdade",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS NOSSA SENHORA APARECIDA",
    "district": "IV",
    "area": "CATOLÉ",
    "assessed": 14,
    "doses": 9,
    "id": "2362767",
    "pos": [
      -7.24303,
      -35.885261
    ],
    "address": "Rua João Bezerra Paz, 35 - Tambor",
    "territory": [
      -7.24303,
      -35.885261
    ],
    "scope": "ponto",
    "polygon": "Catolé",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS PORTEIRA DE PEDRA",
    "district": "IV",
    "area": "SANTA TEREZINHA",
    "assessed": 10,
    "doses": 2,
    "id": "2792796",
    "pos": [
      -7.245274,
      -35.850465
    ],
    "address": "Trav. João Galdino, 2388 - Santa Terezinha",
    "territory": [
      -7.245274,
      -35.850465
    ],
    "scope": "ponto",
    "polygon": "Santa Terezinha",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS ROMUALDO BRITO DE FIGUEIREDO",
    "district": "IV",
    "area": "JARDIM PAULISTANO",
    "assessed": 13,
    "doses": 6,
    "id": "5932416",
    "pos": [
      -7.249876,
      -35.895515
    ],
    "address": "Rua Praça Florino da S. Colaço, S/N - Jardim Paulistano",
    "territory": [
      -7.249876,
      -35.895515
    ],
    "scope": "ponto",
    "polygon": "Jardim Paulistano",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS TAMBOR I",
    "district": "IV",
    "area": "TAMBOR",
    "assessed": 19,
    "doses": 14,
    "id": "2362678",
    "pos": [
      -7.254034,
      -35.886185
    ],
    "address": "Rua do Juá, S/N - Tambor",
    "territory": [
      -7.254034,
      -35.886185
    ],
    "scope": "ponto",
    "polygon": "Tambor",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS TAMBOR II",
    "district": "IV",
    "area": "TAMBOR",
    "assessed": 17,
    "doses": 10,
    "id": "2792869",
    "pos": [
      -7.249736,
      -35.889785
    ],
    "address": "Rua Maurício Travassos de Moura, 237 - Tambor",
    "territory": [
      -7.249736,
      -35.889785
    ],
    "scope": "ponto",
    "polygon": "Tambor",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS WILSON FURTADO I",
    "district": "IV",
    "area": "VILA CABRAL",
    "assessed": 21,
    "doses": 10,
    "id": "2362627",
    "pos": [
      -7.240415,
      -35.863798
    ],
    "address": "Rua Maria Araújo, S/N - Vila Cabral",
    "territory": [
      -7.240415,
      -35.863798
    ],
    "scope": "ponto",
    "polygon": "Vila Cabral",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS WILSON FURTADO II",
    "district": "IV",
    "area": "ITARARÉ",
    "assessed": 7,
    "doses": 3,
    "id": "2975637",
    "pos": [
      -7.248055,
      -35.870396
    ],
    "address": "Rua Antônio Matias de Figueiredo, SN - Itararé",
    "territory": [
      -7.2531235,
      -35.87976178021978
    ],
    "scope": "bairro",
    "polygon": "Vila Cabral",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS ALUISIO SALVIANO DE FARIAS",
    "district": "V",
    "area": "ACÁCIO FIGUEIREDO",
    "assessed": 26,
    "doses": 11,
    "id": "9352899",
    "pos": [
      -7.265471,
      -35.931842
    ],
    "address": "Rua Maria Pombo de Farias, 471 - Acácio Figueiredo",
    "territory": [
      -7.269705,
      -35.918816118924454
    ],
    "scope": "bairro",
    "polygon": "Três Irmãs",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS ANA CANTALICE",
    "district": "V",
    "area": "TRÊS IRMÃS",
    "assessed": 26,
    "doses": 11,
    "id": "2363038",
    "pos": [
      -7.271267,
      -35.935933
    ],
    "address": "Rua Irmã Zuleide Porto, S/N  - Três irmãs",
    "territory": [
      -7.271267,
      -35.935933
    ],
    "scope": "ponto",
    "polygon": "Três Irmãs",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS ANAILDA CARVALHO MARINHO",
    "district": "V",
    "area": "ACÁCIO FIGUEIREDO",
    "assessed": 27,
    "doses": 10,
    "id": "9352902",
    "pos": [
      -7.267369,
      -35.928068
    ],
    "address": "Rua Maria da Penha Castro Silva, QP1 - Acácio Figuereido",
    "territory": [
      -7.269705,
      -35.918816118924454
    ],
    "scope": "bairro",
    "polygon": "Três Irmãs",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS ARGEMIRO DE FIGUEIREDO",
    "district": "V",
    "area": "CRUZEIRO",
    "assessed": 12,
    "doses": 2,
    "id": "2362406",
    "pos": [
      -7.248799,
      -35.900669
    ],
    "address": "Rua José Gonçalves Lucena, S/N - Cruzeiro",
    "territory": [
      -7.248799,
      -35.900669
    ],
    "scope": "ponto",
    "polygon": "Cruzeiro",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS BAIRRO DAS CIDADES I",
    "district": "V",
    "area": "BAIRRO DAS CIDADES",
    "assessed": 9,
    "doses": 4,
    "id": "2362686",
    "pos": [
      -7.274625,
      -35.925787
    ],
    "address": "Rua São João Del Rei, 22 - Bairro das Cidades",
    "territory": [
      -7.274625,
      -35.925787
    ],
    "scope": "ponto",
    "polygon": "Cidades",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS BAIRRO DAS CIDADES II",
    "district": "V",
    "area": "BAIRRO DAS CIDADES",
    "assessed": 35,
    "doses": 13,
    "id": "2612771",
    "pos": [
      -7.274625,
      -35.925787
    ],
    "address": "Rua São João Del Rei, 22 - Bairro das Cidades",
    "territory": [
      -7.274625,
      -35.925787
    ],
    "scope": "ponto",
    "polygon": "Cidades",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS BENJAMIM B. DA SILVA",
    "district": "V",
    "area": "CATINGUEIRA",
    "assessed": 21,
    "doses": 11,
    "id": "2362759",
    "pos": [
      -7.272923,
      -35.923905
    ],
    "address": "Rua Manoel Batista , S/N - Catingueira",
    "territory": [
      -7.272923,
      -35.923905
    ],
    "scope": "ponto",
    "polygon": "Acácio Figueiredo",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS CATOLE DE ZE FERREIRA",
    "district": "V",
    "area": "CATOLÉ DE ZÉ FERREIRA",
    "assessed": 24,
    "doses": 10,
    "id": "2362694",
    "pos": [
      -7.2788,
      -35.911819
    ],
    "address": "Rua Dulce Amorim, 360 - Catolé de Zé Ferreira",
    "territory": [
      -7.2788,
      -35.911819
    ],
    "scope": "ponto",
    "polygon": "Velame",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS LIBERDADE",
    "district": "V",
    "area": "LIBERDADE",
    "assessed": 11,
    "doses": 6,
    "id": "4565193",
    "pos": [
      -7.242559,
      -35.897244
    ],
    "address": "RUA MANOEL LEONARDO GOMES",
    "territory": [
      -7.242559,
      -35.897244
    ],
    "scope": "ponto",
    "polygon": "Liberdade",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS MARIA DE LOURDES LEONCIO",
    "district": "V",
    "area": "NOVO CRUZEIRO",
    "assessed": 46,
    "doses": 21,
    "id": "6267939",
    "pos": [
      -7.2534,
      -35.903401
    ],
    "address": "Rua Josefa Schafer, S/N - Novo Cruzeiro",
    "territory": [
      -7.2534,
      -35.903401
    ],
    "scope": "ponto",
    "polygon": "Cruzeiro",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS NOVO HORIZONTE",
    "district": "V",
    "area": "NOVO HORIZONTE",
    "assessed": 42,
    "doses": 12,
    "id": "5968992",
    "pos": [
      -7.258999,
      -35.900797
    ],
    "address": "Av. João Wallig, 2677A - Novo Horizonte",
    "territory": [
      -7.258999,
      -35.900797
    ],
    "scope": "ponto",
    "polygon": "Distrito Industrial",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS RAIFF RAMALHO",
    "district": "V",
    "area": "SANTA CRUZ",
    "assessed": 19,
    "doses": 9,
    "id": "2362309",
    "pos": [
      -7.246138,
      -35.912467
    ],
    "address": "Rua Francisco Lopes de Almeida, S/N - Santa Cruz",
    "territory": [
      -7.246138,
      -35.912467
    ],
    "scope": "ponto",
    "polygon": "Santa Cruz",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS RESSURREIÇÃO",
    "district": "V",
    "area": "RESSURREIÇÃO",
    "assessed": 9,
    "doses": 6,
    "id": "5485754",
    "pos": [
      -7.256378,
      -35.90525
    ],
    "address": "Rua Iara Cordeiro da Costa, 400 - Ressurreição",
    "territory": [
      -7.256378,
      -35.90525
    ],
    "scope": "ponto",
    "polygon": "Cruzeiro",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS RONALDO CUNHA LIMA",
    "district": "V",
    "area": "TRÊS IRMÃS",
    "assessed": 3,
    "doses": 2,
    "id": "2595397",
    "pos": [
      -7.2573487908,
      -35.9220528603
    ],
    "address": "Rua Dalila Brito de Oliveira, S/N - Três Irmãs",
    "territory": [
      -7.2573487908,
      -35.9220528603
    ],
    "scope": "ponto",
    "polygon": "Três Irmãs",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS SERRA DA BORBOREMA",
    "district": "V",
    "area": "LIGEIRO",
    "assessed": 2,
    "doses": 1,
    "id": "2792761",
    "pos": null,
    "address": "Rua André Dias Pereira, 303 - Ligeiro",
    "territory": [
      -7.288838,
      -35.908088
    ],
    "scope": "localidade",
    "polygon": "",
    "locationNote": "A posição cadastral no Centro foi descartada. O endereço do prédio ainda precisa de confirmação."
  },
  {
    "name": "UBS SEVERINO DE SOUZA COSTA",
    "district": "V",
    "area": "PRESIDENTE MÉDICI",
    "assessed": 2,
    "doses": 2,
    "id": "9387927",
    "pos": [
      -7.246366,
      -35.912394
    ],
    "address": "Rua Francisco Lopes de Almeida, S/N - Santa Cruz",
    "territory": [
      -7.253833,
      -35.912322201417
    ],
    "scope": "bairro",
    "polygon": "Santa Cruz",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS VELAME",
    "district": "V",
    "area": "VELAME",
    "assessed": 62,
    "doses": 34,
    "id": "2792877",
    "pos": [
      -7.256563,
      -35.910379
    ],
    "address": "Rua Coração de Jesus, 63 - Velame",
    "territory": [
      -7.275328999999999,
      -35.90389140307181
    ],
    "scope": "bairro",
    "polygon": "Presidente Médice",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS ANA AMELIA VILAR CANTALICE",
    "district": "VI",
    "area": "ROCHA CAVALCANTE",
    "assessed": 26,
    "doses": 12,
    "id": "5053137",
    "pos": [
      -7.251437,
      -35.921255
    ],
    "address": "Rua Fernando Noronha, S/N – Rocha  Cavalcante",
    "territory": [
      -7.251437,
      -35.921255
    ],
    "scope": "ponto",
    "polygon": "Três Irmãs",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS ANTONIO AURÉLIO VENTURA",
    "district": "VI",
    "area": "TRÊS IRMÃS",
    "assessed": 27,
    "doses": 16,
    "id": "2595389",
    "pos": [
      -7.253229,
      -35.925867
    ],
    "address": "Rua Maria Eva de Moura, S/N - Três Irmãs/Cinza",
    "territory": [
      -7.253229,
      -35.925867
    ],
    "scope": "ponto",
    "polygon": "Três Irmãs",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS DJALMA BARBOSA",
    "district": "VI",
    "area": "CATOLÉ DE BOA VISTA",
    "assessed": 9,
    "doses": 2,
    "id": "2362724",
    "pos": [
      -7.271765,
      -36.095593
    ],
    "address": "Distrito de Catolé de Boa Vista",
    "territory": [
      -7.271765,
      -36.095593
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS ESTREITO",
    "district": "VI",
    "area": "ESTREITO",
    "assessed": 20,
    "doses": 11,
    "id": "2792745",
    "pos": [
      -7.267743,
      -35.998513
    ],
    "address": "Sítio Estreito",
    "territory": [
      -7.267743,
      -35.998513
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS GRANDE CAMPINA",
    "district": "VI",
    "area": "GRANDE CAMPINA",
    "assessed": 23,
    "doses": 11,
    "id": "6050565",
    "pos": [
      -7.237135,
      -35.924154
    ],
    "address": "Av. Plínio Lemos, SN - Malvinas",
    "territory": [
      -7.237135,
      -35.924154
    ],
    "scope": "ponto",
    "polygon": "Malvinas",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS JARDIM VERDEJANTE",
    "district": "VI",
    "area": "TRÊS IRMÃS",
    "assessed": 38,
    "doses": 26,
    "id": "5131960",
    "pos": [
      -7.253114,
      -35.934644
    ],
    "address": "Rua Raul Pereira  dos Santos, 80A - Três Irmãs",
    "territory": [
      -7.253114,
      -35.934644
    ],
    "scope": "ponto",
    "polygon": "Três Irmãs",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS MALVINAS I",
    "district": "VI",
    "area": "MALVINAS",
    "assessed": 15,
    "doses": 6,
    "id": "5053250",
    "pos": [
      -7.246872,
      -35.920993
    ],
    "address": "Rua das Juremas,  68 – Malvinas",
    "territory": [
      -7.246872,
      -35.920993
    ],
    "scope": "ponto",
    "polygon": "Malvinas",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS MALVINAS II",
    "district": "VI",
    "area": "MALVINAS",
    "assessed": 15,
    "doses": 8,
    "id": "5053285",
    "pos": [
      -7.24313,
      -35.922772
    ],
    "address": "Rua dos Caruás, 151 - Malvinas",
    "territory": [
      -7.24313,
      -35.922772
    ],
    "scope": "ponto",
    "polygon": "Malvinas",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS MALVINAS III",
    "district": "VI",
    "area": "MALVINAS",
    "assessed": 9,
    "doses": 4,
    "id": "5053269",
    "pos": [
      -7.24762,
      -35.927084
    ],
    "address": "Rua Lidia Batista Marques, 203 - Malvinas",
    "territory": [
      -7.24762,
      -35.927084
    ],
    "scope": "ponto",
    "polygon": "Malvinas",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS MARIA DAS GRAÇAS AGUIAR DRA GAU",
    "district": "VI",
    "area": "MALVINAS",
    "assessed": 13,
    "doses": 5,
    "id": "5617332",
    "pos": [
      -7.248417,
      -35.926614
    ],
    "address": "Rua Querubina Pereira do Santos, 185 - Malvinas",
    "territory": [
      -7.248417,
      -35.926614
    ],
    "scope": "ponto",
    "polygon": "Malvinas",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS MALVINAS IV",
    "district": "VI",
    "area": "MALVINAS",
    "assessed": 4,
    "doses": 2,
    "id": "9360093",
    "pos": [
      -7.237135,
      -35.924154
    ],
    "address": "Av. Plínio Lemos, SN - Malvinas",
    "territory": [
      -7.237135,
      -35.924154
    ],
    "scope": "ponto",
    "polygon": "Malvinas",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS PAUS BRANCOS",
    "district": "VI",
    "area": "SÍTIO PAUS BRANCOS",
    "assessed": 4,
    "doses": 1,
    "id": "2792788",
    "pos": [
      -7.358221,
      -36.046198
    ],
    "address": "Sítio Paus Brancos",
    "territory": [
      -7.358221,
      -36.046198
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS PORTAL SUDOESTE",
    "district": "VI",
    "area": "PORTAL SUDOESTE",
    "assessed": 51,
    "doses": 29,
    "id": "0814725",
    "pos": [
      -7.264701,
      -35.933257
    ],
    "address": "Rua Pedro Feitosa Neves Filho, 170A - Portal Sudoeste",
    "territory": [
      -7.264701,
      -35.933257
    ],
    "scope": "ponto",
    "polygon": "Três Irmãs",
    "locationNote": "Referência do endereço no CNEFE/IBGE 2022, pela rua e pelo número. A entrada do prédio pode variar."
  },
  {
    "name": "UBS BEIJA FLOR ZONA RURAL I",
    "district": "VII",
    "area": "SÃO JOSÉ DA MATA",
    "assessed": 14,
    "doses": 7,
    "id": "2792818",
    "pos": [
      -7.176622,
      -35.99683
    ],
    "address": "Sítio Tambor - São José da Mata",
    "territory": [
      -7.176622,
      -35.99683
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS BEM TE VI ZONA RURAL II",
    "district": "VII",
    "area": "SÃO JOSÉ DA MATA",
    "assessed": 15,
    "doses": 8,
    "id": "2792826",
    "pos": [
      -7.177506,
      -36.021438
    ],
    "address": "Sítio Bosque - São José da Mata",
    "territory": [
      -7.177506,
      -36.021438
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS COLIBRI ZONA URBANA I",
    "district": "VII",
    "area": "SÃO JOSÉ DA MATA",
    "assessed": 8,
    "doses": 0,
    "id": "2792842",
    "pos": [
      -7.18474,
      -35.985626
    ],
    "address": "Rua Arnaldo Luís de Melo, 154 - São  José da  Mata",
    "territory": [
      -7.18474,
      -35.985626
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS MUTIRÃO",
    "district": "VII",
    "area": "MUTIRÃO",
    "assessed": 33,
    "doses": 18,
    "id": "2362651",
    "pos": [
      -7.228542,
      -35.947401
    ],
    "address": "Rua Praça Caixa D’água S/N - Mutirão",
    "territory": [
      -7.228542,
      -35.947401
    ],
    "scope": "ponto",
    "polygon": "Serrotão",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS NELY MAIA",
    "district": "VII",
    "area": "BODOCONGÓ",
    "assessed": 20,
    "doses": 7,
    "id": "2362643",
    "pos": [
      -7.208985,
      -35.933155
    ],
    "address": "Rua Santa Terezinha, S/N - Bodocongó",
    "territory": [
      -7.220934,
      -35.91990506091818
    ],
    "scope": "bairro",
    "polygon": "São Januário",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS ODETE LEANDRO DE OLIVEIRA",
    "district": "VII",
    "area": "BODOCONGÓ",
    "assessed": 16,
    "doses": 7,
    "id": "2362600",
    "pos": [
      -7.210045,
      -35.915408
    ],
    "address": "Rua Baraunas, S/N - Universitario/Bodocongó",
    "territory": [
      -7.220934,
      -35.91990506091818
    ],
    "scope": "bairro",
    "polygon": "Universitário",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS PARDAL ZONA RURAL III",
    "district": "VII",
    "area": "SÍTIO CAPIM GRANDE",
    "assessed": 18,
    "doses": 9,
    "id": "2792834",
    "pos": [
      -7.217689,
      -36.005027
    ],
    "address": "Capim Grande, 203 - Sitio Capim Grande",
    "territory": [
      -7.217689,
      -36.005027
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS SABIA ZONA URBANA II",
    "district": "VII",
    "area": "SÃO JOSÉ DA MATA",
    "assessed": 12,
    "doses": 6,
    "id": "2792850",
    "pos": [
      -7.177486,
      -35.981495
    ],
    "address": "Rua José Francisco de Farias S/N - São  José da  Mata",
    "territory": [
      -7.177486,
      -35.981495
    ],
    "scope": "ponto",
    "polygon": "",
    "locationNote": "Coordenada cadastral do CNES. A conferência territorial não identifica a entrada do prédio."
  },
  {
    "name": "UBS SÃO JANUÁRIO II",
    "district": "VII",
    "area": "BODOCONGÓ",
    "assessed": 23,
    "doses": 9,
    "id": "2595427",
    "pos": [
      -7.207632,
      -35.945562
    ],
    "address": "Rua Maria Emília Sobrinho, S/N - Bodocongó",
    "territory": [
      -7.220934,
      -35.91990506091818
    ],
    "scope": "bairro",
    "polygon": "Catirina",
    "locationNote": "Referência de estabelecimento de saúde no CNEFE/IBGE 2022. A entrada atual do prédio pode variar."
  },
  {
    "name": "UBS UFCG",
    "district": "VII",
    "area": "BODOCONGÓ",
    "assessed": 14,
    "doses": 8,
    "id": "4528077",
    "pos": [
      -7.210802,
      -35.918979
    ],
    "address": "Rua Juvencio Arruda, 795 - Bodocongó \n(CCBS - Bloco de Psicologia)",
    "locationNote": "Localização aproximada do CCBS. Referência do endereço nº 795 no CNEFE/IBGE 2022 (UFCG Medicina). A entrada da UBS no Bloco de Psicologia ainda precisa de confirmação.",
    "territory": [
      -7.210802,
      -35.918979
    ],
    "scope": "ponto",
    "polygon": "Bodocongó"
  }
];
