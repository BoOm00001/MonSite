-- Chérif : Ce script prépare la première structure Oracle pour suivre les visites du portfolio.
-- Il garde une approche prudente : l'adresse IP brute n'est pas stockée, seulement un hash calculé par l'API C# plus tard.
-- Le script pourra être exécuté dans un conteneur Oracle Docker quand la base sera créée.

CREATE TABLE visitor_session (
    visitor_session_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    visitor_key        VARCHAR2(100),
    ip_hash            VARCHAR2(256) NOT NULL,
    user_agent_hash    VARCHAR2(256),
    consent_status     VARCHAR2(30) DEFAULT 'unknown' NOT NULL,
    first_seen_at      TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    last_seen_at       TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,

    CONSTRAINT chk_visitor_session_consent
        CHECK (consent_status IN ('unknown', 'accepted', 'refused'))
);

CREATE TABLE app_tab (
    tab_id    NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    tab_code  VARCHAR2(50) NOT NULL UNIQUE,
    tab_label VARCHAR2(100) NOT NULL,
    tab_path  VARCHAR2(200),
    is_active NUMBER(1) DEFAULT 1 NOT NULL,

    CONSTRAINT chk_app_tab_active
        CHECK (is_active IN (0, 1))
);

CREATE TABLE visit_event (
    visit_event_id     NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    visitor_session_id NUMBER NOT NULL,
    tab_id             NUMBER,
    event_type         VARCHAR2(50) NOT NULL,
    page_path          VARCHAR2(300),
    clicked_label      VARCHAR2(150),
    event_at           TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    metadata_json      CLOB,

    CONSTRAINT fk_visit_event_session
        FOREIGN KEY (visitor_session_id)
        REFERENCES visitor_session(visitor_session_id),

    CONSTRAINT fk_visit_event_tab
        FOREIGN KEY (tab_id)
        REFERENCES app_tab(tab_id),

    CONSTRAINT chk_visit_event_type
        CHECK (event_type IN ('page_view', 'tab_click', 'contact_click', 'external_link_click')),

    CONSTRAINT chk_visit_event_metadata_json
        CHECK (metadata_json IS JSON)
);

CREATE INDEX idx_visit_event_session
ON visit_event(visitor_session_id);

CREATE INDEX idx_visit_event_at
ON visit_event(event_at);

CREATE INDEX idx_visit_event_type
ON visit_event(event_type);

COMMENT ON TABLE visitor_session IS 'Session anonyme ou pseudonyme d''un visiteur du portfolio.';
COMMENT ON COLUMN visitor_session.ip_hash IS 'Hash de l''adresse IP, calculé côté API pour éviter de stocker l''IP brute.';
COMMENT ON COLUMN visitor_session.user_agent_hash IS 'Hash du user-agent, utile pour reconnaître une session sans stocker la valeur complète.';
COMMENT ON COLUMN visitor_session.consent_status IS 'État du consentement visiteur pour le suivi.';

COMMENT ON TABLE app_tab IS 'Liste contrôlée des onglets ou sections principales du portfolio.';
COMMENT ON TABLE visit_event IS 'Événements de visite : page vue, onglet cliqué, contact, ou lien externe.';
COMMENT ON COLUMN visit_event.metadata_json IS 'Données optionnelles au format JSON pour enrichir un événement sans modifier le schéma.';

INSERT INTO app_tab (tab_code, tab_label, tab_path)
VALUES ('home', 'Accueil', '#accueil');

INSERT INTO app_tab (tab_code, tab_label, tab_path)
VALUES ('career', 'Carrière informatique', '#carriere');

INSERT INTO app_tab (tab_code, tab_label, tab_path)
VALUES ('projects', 'Portfolio / Projets', '#projets');

INSERT INTO app_tab (tab_code, tab_label, tab_path)
VALUES ('path', 'Parcours hors informatique', '#parcours');

INSERT INTO app_tab (tab_code, tab_label, tab_path)
VALUES ('cv', 'CV', '#cv');

INSERT INTO app_tab (tab_code, tab_label, tab_path)
VALUES ('contact', 'Contact', '#contact');

COMMIT;
