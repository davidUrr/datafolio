/* Datos del Data Folio. Editar aquí; la página se dibuja sola.
   Anonimización: "ctx" describe el tipo de organización, nunca el nombre del cliente.
   Niveles de habilidad por proyecto: 2 = central, 1 = de apoyo.
   MOSTRAR_ENLACES_CLIENTE = false oculta los enlaces cuyo dominio revela el nombre del cliente. */
window.MOSTRAR_ENLACES_CLIENTE = true;

window.AREAS = [
  {id:"ml",  name:"Machine learning"},
  {id:"nlp", name:"NLP e IA generativa"},
  {id:"sim", name:"Estadística y simulación"},
  {id:"de",  name:"Ingeniería de datos"},
  {id:"bi",  name:"BI y visualización"},
  {id:"prod",name:"Producto y despliegue"}
];

window.SKILLS = [
  {id:"sup",   area:"ml",  name:"Regresión y clasificación"},
  {id:"ens",   area:"ml",  name:"Ensambles (RF, GBR, LightGBM)"},
  {id:"hpo",   area:"ml",  name:"Optimización (Optuna, CV)"},
  {id:"imb",   area:"ml",  name:"Clases desbalanceadas (SMOTE)"},
  {id:"dl",    area:"ml",  name:"Deep learning y visión (CNN)"},
  {id:"nlp",   area:"nlp", name:"NLP clásico (TF‑IDF, NER)"},
  {id:"topic", area:"nlp", name:"Modelado de tópicos (LDA)"},
  {id:"llm",   area:"nlp", name:"LLM y prompt engineering"},
  {id:"rag",   area:"nlp", name:"RAG y bases vectoriales"},
  {id:"agt",   area:"nlp", name:"Agentes y multiagente"},
  {id:"hf",    area:"nlp", name:"Transformers (Whisper, BART)"},
  {id:"doc",   area:"nlp", name:"Extracción de documentos y OCR"},
  {id:"eda",   area:"sim", name:"EDA y estadística"},
  {id:"des",   area:"sim", name:"Simulación de eventos discretos"},
  {id:"mc",    area:"sim", name:"Monte Carlo y escenarios"},
  {id:"mkt",   area:"sim", name:"Dimensionamiento de mercado"},
  {id:"fin",   area:"sim", name:"Modelación financiera"},
  {id:"etl",   area:"de",  name:"ETL y pipelines"},
  {id:"sql",   area:"de",  name:"SQL analítico (PostgreSQL, SQLite)"},
  {id:"scr",   area:"de",  name:"Web scraping (Selenium)"},
  {id:"api",   area:"de",  name:"APIs y datos abiertos"},
  {id:"dq",    area:"de",  name:"Calidad y validación de datos"},
  {id:"orq",   area:"de",  name:"Orquestación (Apache Airflow)"},
  {id:"kpi",   area:"bi",  name:"Diseño de métricas y KPI"},
  {id:"pbi",   area:"bi",  name:"Power BI (DAX, PBIP)"},
  {id:"st",    area:"bi",  name:"Streamlit y Plotly"},
  {id:"web",   area:"bi",  name:"Visualización web (ECharts, React)"},
  {id:"dim",   area:"bi",  name:"Modelado dimensional"},
  {id:"bpmn",  area:"prod",name:"Procesos y BPMN"},
  {id:"erp",   area:"prod",name:"ERP Odoo (módulos a medida)"},
  {id:"dep",   area:"prod",name:"Despliegue (FastAPI, Docker, nube)"},
  {id:"test",  area:"prod",name:"Pruebas automatizadas"}
];

window.PROJECTS = [
  {id:"bodega", short:"Bodega de datos financiera", areas:["de"],
   title:"Bodega de datos financiera de empresas colombianas",
   ctx:"Proyecto propio con datos públicos y comerciales",
   problem:"El benchmarking financiero exigía cruzar a mano decenas de exportaciones con formatos distintos.",
   solution:"Cargas incrementales con historial de versiones, deduplicación, perfilado y resolución de entidades por NIT. Calcula 54 razones financieras, enriquece con datos DANE y exporta a Power BI. Tiene pruebas unitarias.",
   result:"19.261 empresas y 5,98 M de observaciones históricas, 2014–2025.",
   stack:"Python, SQLite, SQL, Power BI",
   skills:{kpi:2,etl:2,sql:2,dq:2,test:2,dim:2,fin:1,pbi:1}},

  {id:"carga", short:"Costos de transporte de carga", areas:["ml","de"],
   title:"Modelo de ML para estimar costos del transporte de carga",
   ctx:"Trabajo de grado, Especialización en Ciencia de Datos (UNAD) · Concurso Datos a la U · Ponencia Programa Delfín 2024",
   problem:"El sector no logra caracterizar la carga ni estimar con precisión el costo de un viaje.",
   solution:"Consolidé los manifiestos del RNDC 2015–2023, los enriquecí con DIVIPOLA y límites de peso vehicular, hice EDA (estacionalidad, efecto COVID, matriz origen–destino) y comparé regresión lineal, Random Forest y Gradient Boosting.",
   result:"13,4 M registros. Random Forest reentrenado: R² 0,96. Gradient Boosting afinado con Optuna: R² 0,92.",
   stack:"Python, pandas, scikit-learn, Optuna, joblib",
   skills:{sup:2,ens:2,hpo:2,eda:2,etl:1,api:2,dq:1},
   links:[{label:"Repositorio",url:"https://github.com/davidUrr/DatosalaU_R3_G17"}]},

  {id:"aduanera", short:"Inteligencia aduanera", areas:["bi","de"],
   title:"Suite de inteligencia aduanera y competitiva",
   ctx:"Empresa de agroinsumos · la misma arquitectura se replicó para un manufacturero industrial y una universidad",
   problem:"La empresa no sabía en qué nichos y países crecer ni quiénes eran los clientes de sus competidores.",
   solution:"Tablero ejecutivo de exportaciones e importaciones con KPI de participación, Pareto 80/20, matriz de priorización de nichos, coropleta mundial y análisis de fidelidad de clientes. Los nombres de países de la DIAN se normalizan a ISO.",
   result:"Base de 261 MB en SQLite. 122 países normalizados. 7 vistas de análisis.",
   stack:"Python, Streamlit, Plotly, pandas, SQLite",
   skills:{kpi:2,st:2,etl:2,sql:2,eda:2,dq:1,mkt:1},
   links:[{label:"Demo",url:"https://agrosilicium.streamlit.app/",client:true}]},

  {id:"oportunidades", short:"Monitor y clasificador de oportunidades", areas:["ml","nlp","de"],
   title:"Monitor de licitaciones con clasificador ML y LLM",
   ctx:"Centro de desarrollo tecnológico del sector eléctrico",
   problem:"Cada semana las convocatorias relevantes se pierden entre más de 20 portales.",
   solution:"Recolectores por fuente (SECOP II por API Socrata, banca multilateral, agencias de la ONU, empresas de servicios públicos) que alimentan un histórico en SQLite. Clasificación con TF‑IDF + Random Forest/Gradient Boosting, SMOTE y validación estratificada, comparada con un LLM local (Ollama) y otro en la nube (Llama 3.3 70B). Incluye el cruce de requisitos con las capacidades técnicas de la organización.",
   result:"Más de 20 fuentes automatizadas, un dataset etiquetado y una priorización por puntaje.",
   stack:"Python, Selenium, sodapy, scikit-learn, imbalanced-learn, Ollama, Groq, SQLite",
   skills:{scr:2,api:2,etl:2,sql:2,nlp:2,ens:2,imb:2,sup:2,llm:2,hpo:1}},

  {id:"devoluciones", short:"Simulación de procesos tributarios", areas:["sim","bi","prod"],
   title:"Simulador AS‑IS / TO‑BE de devoluciones tributarias",
   ctx:"Secretaría de Hacienda municipal · área metropolitana",
   problem:"Las devoluciones y compensaciones tardaban demasiado y no se sabía dónde se perdía el tiempo.",
   solution:"Simulación de eventos discretos con Monte Carlo (100 réplicas de 80 casos) a partir de más de 10 entrevistas, con capacidad, reprocesos, caídas de sistema y curva de aprendizaje. Genera BPMN 2.0 con mapa de calor y usa un motor de días hábiles con festivos colombianos. Se complementa con un prototipo de bitácora y alertas de vencimiento.",
   result:"Días a decisión: 52,4 → 27,0 (−48,5 %). Decisiones dentro del plazo legal: 88,7 % → 99,9 %. Cifras con supuestos de demostración.",
   stack:"Python, Streamlit, Plotly, pandas, SQLite",
   skills:{kpi:1,des:2,mc:2,bpmn:2,st:2,eda:1,sql:1},
   links:[{label:"Simulador",url:"https://demo-devoluciones-medellin.streamlit.app/",client:true},
          {label:"Sistema de seguimiento",url:"https://demo-devoluciones-medellin-sistema.streamlit.app/",client:true}]},

  {id:"lonja", short:"BI del sector inmobiliario", areas:["bi","de"],
   title:"ETL y tablero Power BI del mercado inmobiliario",
   ctx:"Gremio inmobiliario regional",
   problem:"El gremio necesitaba un observatorio con cifras oficiales actualizables.",
   solution:"ETL modular por línea de comandos que integra transacciones IGAC (CSV de 9,4 GB), DANE, SNR, RUES (supervivencia empresarial) y EMIS en SQLite con tabla de auditoría. Tablero Power BI de 7 páginas con mapas.",
   result:"Más de 6 fuentes oficiales en un solo modelo, con trazabilidad de cada carga.",
   stack:"Python, SQLite, Power BI (PBIP), GeoJSON",
   skills:{kpi:1,etl:2,sql:2,pbi:2,dim:2,api:1,dq:1,eda:1},
   links:[{label:"Tablero Power BI",url:"https://app.powerbi.com/view?r=eyJrIjoiNWVhYjI4ZTYtNjRlOS00ZDkxLThiNjItODhkMjFmMTQ5M2RiIiwidCI6IjM0NmYwM2ZmLTE2MGItNDRjMy04ZTllLTA1NjE0YjYwZjhmMiIsImMiOjR9"}]},

  {id:"competitividad", short:"Competitividad municipal", areas:["bi"],
   title:"Tablero de competitividad municipal",
   ctx:"Entidad pública departamental",
   problem:"La entidad necesitaba comparar a los municipios con indicadores homogéneos.",
   solution:"Esquema estrella (tablas dim_ y fact_), origen de datos parametrizado y tema visual institucional, todo desarrollado como código PBIP/TMDL.",
   result:"Comparativo municipal publicado en la web.",
   stack:"Power BI (PBIP, TMDL), Excel",
   skills:{kpi:2,pbi:2,dim:2,etl:1,eda:1},
   links:[{label:"Tablero Power BI",url:"https://app.powerbi.com/view?r=eyJrIjoiYjY0OTc3YTctNjY2ZC00YzlhLWE5MWItNTNkM2FlZDI5MmRjIiwidCI6IjM0NmYwM2ZmLTE2MGItNDRjMy04ZTllLTA1NjE0YjYwZjhmMiIsImMiOjR9"}]},

  {id:"inmobiliario", short:"Observatorio y radiografía empresarial", areas:["bi","de"],
   title:"Observatorio sectorial y radiografía empresarial",
   ctx:"Demostrador para una cámara de comercio regional",
   problem:"La información del sector inmobiliario estaba dispersa entre el RUES, el IGAC, el DANE y los estados financieros.",
   solution:"SPA estática con ETL en Python desde SQLite, validación y conciliación SQL, mapas coropléticos y un perfil por empresa con comparador de hasta 4 firmas y exportación a CSV. Usa design tokens comunes con el tema de Power BI.",
   result:"69 municipios, 19.314 registros sectoriales y 821 empresas con estados financieros 2020–2024.",
   stack:"Python, SQLite, JavaScript, ECharts, GitHub Pages",
   skills:{web:2,etl:2,dq:2,sql:2,eda:1,dim:1,dep:1},
   links:[{label:"Demo en vivo",url:"https://davidurr.github.io/inmobiliario-aburra-sur/#observatorio/resumen",client:true}]},

  {id:"manufactura", short:"BI de planta con datos sintéticos", areas:["bi","sim"],
   title:"Sistema estratégico de planta con datos sintéticos",
   ctx:"Empresa manufacturera de tableros de madera",
   problem:"Se necesitaba diseñar los indicadores antes de tener datos reales de la planta.",
   solution:"Simulé el flujo productivo con una cola de eventos para generar órdenes, paros, devoluciones y operarios con el mismo esquema que la app de planta. Construí el modelo dimensional y las medidas DAX, y generé el PBIP por código.",
   result:"Tablero listo para conectarse a la operación real sin rediseño.",
   stack:"Python, SQLite, Power BI, DAX, Node.js",
   skills:{kpi:2,des:2,pbi:2,dim:2,sql:1,etl:1}},

  {id:"sentencias", short:"NLP de sentencias judiciales", areas:["nlp","ml"],
   title:"Extracción de información de sentencias judiciales con NLP",
   ctx:"Capstone de un programa de ciencia de datos, equipo de 5 · Entidad pública de restitución de tierras",
   problem:"Las sentencias son PDF semiestructurados sin índice, lo que impide contrastar lo que ordena el juez con lo que se pidió en la demanda.",
   solution:"Pipeline de texto con corrección y limpieza (textacy), reconocimiento de entidades con spaCy y reglas, TF‑IDF y modelado de tópicos LDA/LSI. Clasificador LightGBM por característica; se evaluó SMOTE y se probó IBM Watson Discovery. Se propuso servir los modelos con FastAPI.",
   result:"50 sentencias y 8.715 oraciones. El modelo devuelve la probabilidad de 5 características prioritarias, junto con el fragmento de texto que la respalda.",
   stack:"Python, spaCy, gensim, scikit-learn, LightGBM, pyLDAvis, IBM Watson",
   skills:{nlp:2,topic:2,ens:2,sup:2,imb:1,doc:2,dep:1}},

  {id:"auditoria", short:"Auditor con RAG y agentes", areas:["nlp","prod"],
   title:"Auditorías asistidas por IA: RAG y multiagente",
   ctx:"Piloto con un organismo de certificación · normas ISO 9001 y SG‑SST",
   problem:"Las auditorías documentales dependen de revisar evidencia norma por norma, de forma manual.",
   solution:"RAG sobre la norma y la guía de auditoría (LlamaParse, embeddings, ChromaDB, LangChain) con una prueba de precisión por cláusula. Además, un pipeline de 5 fases en Gemini (ingesta, brechas, evaluación por cláusula, hallazgos, entregables) y una app de 2 agentes, investigador y auditor.",
   result:"La prueba de recuperación exige al menos 80 % de precisión por cláusula. El piloto se validó y se estimó su ROI.",
   stack:"Python, LangChain, ChromaDB, OpenAI, Gemini, Streamlit, pytest",
   skills:{rag:2,llm:2,agt:2,doc:2,test:2,st:1,fin:1}},

  {id:"regulatoria", short:"Inteligencia regulatoria con LLM", areas:["nlp","de"],
   title:"Inteligencia regulatoria con LLM: 638 resoluciones",
   ctx:"Regulación pública de energía y agua en Colombia",
   problem:"Las oportunidades de negocio que abre cada nueva norma no se detectan a tiempo.",
   solution:"Descarga reanudable con manifiesto, clasificación de cada resolución con un prompt versionado y subagentes en paralelo, triaje y puntaje frente a un catálogo de servicios. Un experto valida el resultado y los informes PPTX se generan automáticamente.",
   result:"638 resoluciones convertidas en registros JSON, una base de conocimiento y una matriz de oportunidades.",
   stack:"Python, LLM (Claude), lxml, openpyxl, python-pptx, matplotlib",
   skills:{scr:2,llm:2,agt:2,doc:1,dq:1,etl:1}},

  {id:"mercado", short:"Agente de estudios de mercado", areas:["nlp","sim"],
   title:"Agente de IA para estudios de mercado",
   ctx:"Unidad de estrategia e innovación",
   problem:"Los estudios de mercado tardaban semanas y cada uno seguía un método distinto.",
   solution:"Un agente con 7 skills: árbol de supuestos, plan de fuentes, investigación, estimación por demanda y por oferta con PERT y Monte Carlo P10–P90, embudo TAM/SAM/SOM y puente al ROI. Incluye 12 reglas de calidad y una prueba de extremo a extremo.",
   result:"Método estandarizado y trazable, con datos de importaciones (DIAN) y rangos de incertidumbre.",
   stack:"Python, agentes LLM, Monte Carlo, openpyxl",
   skills:{agt:2,llm:1,mc:2,mkt:2,fin:2,test:1,api:1}},

  {id:"acreditacion", short:"Inteligencia de acreditación", areas:["de","nlp"],
   title:"Inteligencia de mercado a partir de registros de acreditación",
   ctx:"Centro de desarrollo tecnológico · estudios de laboratorios y certificación",
   problem:"Para dimensionar la competencia hay que leer miles de alcances de acreditación publicados en PDF.",
   solution:"Crawlers de directorios oficiales de acreditación y certificación. Descargan los PDF, los validan con hash, extraen las tablas (Camelot, pdfplumber) y normalizan los códigos de norma con regex. También comparé el rendimiento de asyncio, hilos y ejecución secuencial.",
   result:"Una norma puede rastrearse en 540 laboratorios conservando el estado de cada acreditación.",
   stack:"Python, Selenium, aiohttp, Camelot, pdfplumber, SQLite",
   skills:{scr:2,doc:2,dq:2,sql:2,mkt:1,test:1}},

  {id:"valoracion", short:"App de valoración financiera", areas:["prod","sim"],
   title:"App de valoración de startups y tecnologías",
   ctx:"Unidad de transferencia tecnológica",
   problem:"Dos modelos de valoración vivían en Excel, sin control de versiones ni trazabilidad.",
   solution:"Llevé los modelos a un motor en Python con escenarios, snapshots y roles. Una auditoría de fórmulas con casos de referencia comprueba que el motor reproduce el Excel corregido.",
   result:"Piloto desplegado en contenedor.",
   stack:"FastAPI, Pydantic, SQLAlchemy, PostgreSQL, Docker",
   skills:{fin:2,dep:2,test:2,sql:1,dq:1}},

  {id:"salud", short:"Transformación digital en salud", areas:["de","prod"],
   title:"Transformación digital de una operación de salud con Odoo y Airflow",
   ctx:"Empresa de oxigenoterapia y equipos biomédicos · Director técnico, 2022–2023",
   problem:"El mantenimiento de los equipos y la atención a pacientes se registraban en papel y en hojas sueltas, y la operación debía certificarse ante la autoridad sanitaria.",
   solution:"Implementé en Odoo módulos para prestar el servicio de mantenimiento: órdenes de trabajo, hoja de vida de cada equipo y registros del proceso. Diseñé la historia clínica digital del paciente y orquesté con Apache Airflow las cargas y los informes programados. Lo complementé con RPA para facturación, firma digital y gestión documental, y con dispositivos IoT que miden el consumo de oxígeno y la adherencia al tratamiento.",
   result:"Certificación CCAA ante el INVIMA. Más de 5.000 equipos biomédicos validados y trazables en el sistema.",
   stack:"Odoo, Apache Airflow, Python, PostgreSQL, RPA, IoT",
   skills:{erp:2,orq:2,etl:2,bpmn:2,sql:1,dq:1,dep:1}},

  {id:"portales", short:"Portales sectoriales con IA", areas:["bi","nlp"],
   title:"Portales de datos sectoriales prototipados con IA",
   ctx:"Gremio hotelero · gremio inmobiliario · institución universitaria pública",
   problem:"Los clientes necesitaban validar rápido un observatorio antes de invertir en desarrollarlo.",
   solution:"Prototipos funcionales construidos con prompt engineering en una plataforma de IA: un observatorio hotelero (ocupación, ADR, RevPAR, eventos), un portal de datos inmobiliarios y una plataforma de autoevaluación de calidad académica.",
   result:"3 prototipos publicados, uno de ellos con KPI de 84 hoteles afiliados.",
   stack:"React (Lovable), prompt engineering, datos abiertos",
   skills:{kpi:1,web:2,llm:1,eda:1},
   links:[{label:"Hotelero",url:"https://cotelco-insight-hub.lovable.app/",client:true},
          {label:"Inmobiliario",url:"https://lonja-data-colombia.lovable.app",client:true},
          {label:"Calidad académica",url:"https://itm-calidad-en-marcha.lovable.app",client:true}]},

  {id:"juntas", short:"Plataforma de evaluación de juntas", areas:["prod","bi"],
   title:"Plataforma de autoevaluación de juntas directivas",
   ctx:"Empresa textil y organizaciones del sector solidario",
   problem:"Las evaluaciones de gobierno corporativo debían ser anónimas y verificables.",
   solution:"Plataforma multiinquilino que guarda las respuestas separadas de la identidad, usa tokens de un solo uso y solo muestra resultados cuando se alcanza un número mínimo de respuestas. Los informes se sellan con hash.",
   result:"Una versión completa y otra ligera integrada con Microsoft 365.",
   stack:"React, tRPC, Drizzle, MySQL, Recharts, Cloudflare Workers",
   skills:{web:2,dep:2,test:1,sql:1,dq:1,llm:1}},

  {id:"audio", short:"IA para audio y documentos", areas:["nlp"],
   title:"Transcripción, OCR y clasificación zero‑shot",
   ctx:"Automatizaciones internas y de investigación",
   problem:"Reuniones, facturas y trabajos de grado acumulaban información que no se podía consultar.",
   solution:"Transcripción y traducción con Whisper, que etiqueta a los participantes al cruzarla con la transcripción de Teams. Clasificación zero‑shot de trabajos de grado con BART‑MNLI, OCR con Tesseract y lectura de facturas electrónicas (QR y UBL XML).",
   result:"Procesamiento reanudable en SQLite, apto para miles de documentos.",
   stack:"Hugging Face Transformers, Whisper, BART, Tesseract, PyMuPDF",
   skills:{hf:2,doc:2,nlp:1,sql:1}},

  {id:"landcover", short:"Coberturas de suelo con CNN", areas:["ml"],
   title:"Clasificación de coberturas de suelo en imágenes satelitales",
   ctx:"Proyecto de aprendizaje profundo",
   problem:"Clasificar imágenes Sentinel‑2 en 10 tipos de cobertura.",
   solution:"Comparé una CNN propia con transferencia de aprendizaje (VGG16, AlexNet) y analicé la oclusión para interpretar el modelo.",
   result:"27.000 imágenes EuroSAT. Exactitud de 89 % con VGG16.",
   stack:"Python, Keras, TensorFlow",
   skills:{dl:2,sup:2,eda:1},
   links:[{label:"Repositorio",url:"https://github.com/davidUrr/LandCover"}]}
];

window.KPIS = [
  {k:"proyectos", label:"proyectos documentados"},
  {v:"13,4 M", label:"registros modelados en un solo caso"},
  {v:"20+", label:"fuentes de datos automatizadas"},
  {v:"12 años", label:"en analítica, CTeI y docencia"}
];

window.TIMELINE = [
  {when:"2024 – hoy", what:"Especialista en Estrategia e Innovación", where:"CIDET", note:"IA generativa en procesos de negocio, inteligencia de mercado y regulatoria, BI y prototipado. Coinvestigador del Programa 938 de Minciencias."},
  {when:"2023 – hoy", what:"Ingeniero de datos y consultor independiente", where:"Proyectos para el sector público, gremios e industria", note:"ETL, tableros, simulación y portales de datos."},
  {when:"2022 – 2023", what:"Director técnico", where:"Empresa de salud (oxígeno medicinal)", note:"Transformación digital con Odoo y Apache Airflow: historia clínica digital, registros y módulos del servicio de mantenimiento, RPA e IoT."},
  {when:"2021 – 2022", what:"Gestor de innovación y vigía tecnológico", where:"Alcaldía de Medellín, MedeINN", note:"Tableros de reporte e inteligencia competitiva para el ecosistema GovTech."},
  {when:"2019 – 2021", what:"Consultor en transformación digital", where:"CEIPA, 10X Thinking", note:"Big data, vigilancia tecnológica y auditoría tecnológica."},
  {when:"2014 – 2023", what:"Docente universitario", where:"UdeA, EAFIT, UAN, Remington", note:"Programación, instrumentación y asesoría de tesis de maestría."},
  {when:"2014 – 2015", what:"Joven investigador Colciencias", where:"Universidad de Antioquia", note:"Adquisición de señales biomédicas."}
];

window.EDUCATION = [
  {t:"Especialización en Ciencia de Datos y Analítica", s:"UNAD, 2025"},
  {t:"Maestría en Gestión de Ciencia, Tecnología e Innovación", s:"Universidad de Antioquia, 2016"},
  {t:"Bioingeniería", s:"Universidad de Antioquia, 2012"}
];

window.CERTS = [
  "Databricks Fundamentals Accreditation · Databricks, 2026",
  "Data Analysis with Python · Cognitive Class (IBM), 2023",
  "Técnico en Business Analytics · Fundación Carlos Slim, 2024",
  "Analista de Proyectos BI · Fundación Carlos Slim, 2024",
  "Análisis exploratorio de datos con Python y R · edX",
  "Gestión híbrida de proyectos (Agile), 2025"
];

window.PUBS = [
  "Modelo de Machine Learning para la caracterización de carga y estimación de costos de transporte en Colombia. Congreso Programa Delfín, México, 2024.",
  "Modelo para la medición del nivel de madurez de capacidades empresariales para la productividad y competitividad (48 rutinas, muestra de 862 empresas del Valle de Aburrá), 2019.",
  "Cyber‑Physical Production Systems: Industry 4.0 reference cases to Latin America. LACAR, Springer, 2019.",
  "Device for simulation of restrictive pathologies with non‑invasive mechanical ventilation. Rev. Fac. Ing. UdeA, 2018.",
  "System for processing and simulation of brain signals. IEEE LATINCOM, 2009."
];
