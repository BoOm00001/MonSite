-- Chérif : Ce script prépare la première structure Oracle pour suivre les visites du portfolio.
-- Il garde une approche prudente : l'adresse IP brute n'est pas stockée, seulement un hash calculé par l'API C# plus tard.
-- Le script pourra être exécuté dans un conteneur Oracle Docker quand la base sera créée.

CREATE TABLE session_visiteur (
    id_session_visiteur NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    cle_visiteur        VARCHAR2(100),
    hash_ip             VARCHAR2(256) NOT NULL,
    hash_agent          VARCHAR2(256),
    statut_consentement VARCHAR2(30) DEFAULT 'inconnu' NOT NULL,
    premiere_visite     TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    derniere_visite     TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,

    CONSTRAINT chk_session_visiteur_consentement
        CHECK (statut_consentement IN ('inconnu', 'accepte', 'refuse'))
);

CREATE TABLE onglet_application (
    id_onglet      NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    code_onglet    VARCHAR2(50) NOT NULL UNIQUE,
    libelle_onglet VARCHAR2(100) NOT NULL,
    chemin_onglet  VARCHAR2(200),
    est_actif      NUMBER(1) DEFAULT 1 NOT NULL,

    CONSTRAINT chk_onglet_application_actif
        CHECK (est_actif IN (0, 1))
);

CREATE TABLE evenement_visite (
    id_evenement_visite NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_session_visiteur NUMBER NOT NULL,
    id_onglet           NUMBER,
    type_evenement      VARCHAR2(50) NOT NULL,
    chemin_page         VARCHAR2(300),
    libelle_clique      VARCHAR2(150),
    date_evenement      TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    metadonnees_json    CLOB,

    CONSTRAINT fk_evenement_session
        FOREIGN KEY (id_session_visiteur)
        REFERENCES session_visiteur(id_session_visiteur),

    CONSTRAINT fk_evenement_onglet
        FOREIGN KEY (id_onglet)
        REFERENCES onglet_application(id_onglet),

    CONSTRAINT chk_evenement_type
        CHECK (type_evenement IN ('vue_page', 'clic_onglet', 'clic_contact', 'clic_lien_externe')),

    CONSTRAINT chk_evenement_metadonnees_json
        CHECK (metadonnees_json IS JSON)
);

CREATE INDEX idx_evenement_session
ON evenement_visite(id_session_visiteur);

CREATE INDEX idx_evenement_date
ON evenement_visite(date_evenement);

CREATE INDEX idx_evenement_type
ON evenement_visite(type_evenement);

COMMENT ON TABLE session_visiteur IS 'Session anonyme ou pseudonyme d''un visiteur du portfolio.';
COMMENT ON COLUMN session_visiteur.hash_ip IS 'Hash de l''adresse IP, calculé côté API pour éviter de stocker l''IP brute.';
COMMENT ON COLUMN session_visiteur.hash_agent IS 'Hash du user-agent, utile pour reconnaître une session sans stocker la valeur complète.';
COMMENT ON COLUMN session_visiteur.statut_consentement IS 'État du consentement visiteur pour le suivi.';

COMMENT ON TABLE onglet_application IS 'Liste contrôlée des onglets ou sections principales du portfolio.';
COMMENT ON TABLE evenement_visite IS 'Événements de visite : page vue, onglet cliqué, contact, ou lien externe.';
COMMENT ON COLUMN evenement_visite.metadonnees_json IS 'Données optionnelles au format JSON pour enrichir un événement sans modifier le schéma.';

INSERT INTO onglet_application (code_onglet, libelle_onglet, chemin_onglet)
VALUES ('accueil', 'Accueil', '#accueil');

INSERT INTO onglet_application (code_onglet, libelle_onglet, chemin_onglet)
VALUES ('carriere', 'Carrière informatique', '#carriere');

INSERT INTO onglet_application (code_onglet, libelle_onglet, chemin_onglet)
VALUES ('projets', 'Portfolio / Projets', '#projets');

INSERT INTO onglet_application (code_onglet, libelle_onglet, chemin_onglet)
VALUES ('parcours', 'Parcours hors informatique', '#parcours');

INSERT INTO onglet_application (code_onglet, libelle_onglet, chemin_onglet)
VALUES ('cv', 'CV', '#cv');

INSERT INTO onglet_application (code_onglet, libelle_onglet, chemin_onglet)
VALUES ('contact', 'Contact', '#contact');

COMMIT;
