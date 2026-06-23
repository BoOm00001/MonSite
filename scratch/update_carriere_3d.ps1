$usId = 6

$usTitle = "Créer une page Carriere 3D interactive en vue constellation"
$usDescription = @"
En tant que visiteur du portfolio,<br>
je veux explorer les différentes carrières de Chérif dans une vue 3D interactive en forme de constellation,<br>
afin de comprendre de façon immersive ses expériences, sa polyvalence et les forces développées dans chaque domaine.<br>
<br>
La page Carrière doit présenter les différentes dimensions du profil de Chérif sous forme de bulles ou de nœuds dans une scène 3D sombre et immersive. Les bulles peuvent représenter l'informatique, la cuisine, l'entretien ménager, les responsabilités personnelles et d'autres expériences importantes.<br>
<br>
Le visiteur doit pouvoir naviguer dans la scène, observer les liens entre les différentes dimensions du profil, sélectionner une bulle et voir l'interface se concentrer sur l'élément choisi. L'objectif est de créer une expérience visuelle plus forte qu'une simple liste de postes ou qu'un CV traditionnel.<br>
<br>
Cette page ne remplace pas la section CV. La section CV reste une présentation structurée et professionnelle des expériences. La page Carrière sert plutôt à raconter visuellement les différentes facettes de Chérif et à montrer comment chaque expérience a contribué à son profil actuel.<br>
<br>
Pour la première version, la page doit être développée progressivement. La priorité est de valider la scène 3D de base, puis d'ajouter les bulles, les liens, les interactions et les vraies données.
"@

$usAcceptance = @"
<b>Scénario : Affichage de la page Carrière</b><br>
Étant donné que le visiteur consulte le portfolio,<br>
Quand il accède à la section Carrière,<br>
Alors une page dédiée à la carrière de Chérif est affichée.<br>
<br>
<b>Scénario : Présentation sous forme de constellation</b><br>
Étant donné que la page Carrière doit être immersive,<br>
Quand la page est affichée,<br>
Alors les différentes dimensions du profil sont présentées sous forme de bulles ou de nœuds dans une scène visuelle avec impression de profondeur.<br>
<br>
<b>Scénario : Présentation des dimensions principales</b><br>
Étant donné que Chérif possède plusieurs expériences différentes,<br>
Quand la scène Carrière est affichée,<br>
Alors les dimensions Informatique, Cuisine et Entretien ménager sont représentées.<br>
<br>
<b>Scénario : Présentation des responsabilités personnelles</b><br>
Étant donné que Chérif souhaite aussi montrer une dimension personnelle importante de façon professionnelle,<br>
Quand la scène Carrière est affichée,<br>
Alors une dimension liée aux responsabilités personnelles est représentée sans nuire au ton professionnel du portfolio.<br>
<br>
<b>Scénario : Navigation dans la scène</b><br>
Étant donné que la page utilise une scène 3D ou semi-3D avancée,<br>
Quand le visiteur interagit avec la scène,<br>
Alors il peut percevoir un effet de profondeur, de déplacement, de zoom ou de navigation.<br>
<br>
<b>Scénario : Sélection d'une bulle</b><br>
Étant donné que plusieurs bulles sont affichées,<br>
Quand le visiteur sélectionne une bulle,<br>
Alors cette bulle devient l'élément principal ou mis en évidence dans l'interface.<br>
<br>
<b>Scénario : Affichage des détails</b><br>
Étant donné qu'une bulle représente une carrière ou une dimension du profil,<br>
Quand elle est sélectionnée,<br>
Alors les informations associées peuvent être affichées, comme les expériences, compétences, forces ou liens pertinents.<br>
<br>
<b>Scénario : Cohérence avec le portfolio</b><br>
Étant donné que la page fait partie du portfolio de Chérif,<br>
Quand la scène est affichée,<br>
Alors le style visuel respecte l'identité du site, notamment l'ambiance sombre, moderne et les accents rouges.<br>
<br>
<b>Scénario : Performance</b><br>
Étant donné qu'une scène 3D peut être plus lourde qu'une interface classique,<br>
Quand la page Carrière est chargée,<br>
Alors elle doit rester fluide et ne pas ralentir inutilement le reste du portfolio.<br>
<br>
<b>Scénario : Chargement progressif</b><br>
Étant donné que la scène 3D peut augmenter le poids du frontend,<br>
Quand la page Carrière est intégrée,<br>
Alors son chargement doit pouvoir être isolé ou optimisé afin de ne pas pénaliser la page d'accueil.<br>
<br>
<b>Scénario : Responsive</b><br>
Étant donné que le portfolio peut être consulté sur ordinateur, tablette ou mobile,<br>
Quand la page Carrière est affichée sur différents écrans,<br>
Alors elle reste utilisable et lisible.<br>
<br>
<b>Scénario : Alternative accessible</b><br>
Étant donné qu'une scène 3D n'est pas toujours idéale pour tous les visiteurs,<br>
Quand la scène n'est pas accessible ou adaptée,<br>
Alors une alternative textuelle ou une liste équivalente des carrières doit être prévue.<br>
<br>
<b>Scénario : Réduction des animations</b><br>
Étant donné que certains visiteurs peuvent préférer réduire les animations,<br>
Quand la préférence prefers-reduced-motion est active,<br>
Alors les animations de déplacement, de zoom ou de transition sont réduites ou désactivées.<br>
<br>
<b>Scénario : Validation du projet</b><br>
Étant donné que la page Carrière est ajoutée ou modifiée,<br>
Quand les validations sont exécutées,<br>
Alors npm run test:run et npm run build passent correctement.
"@

Write-Host "Mise à jour de la US #$usId..."
az boards work-item update --id $usId --title $usTitle --description $usDescription --fields "Acceptance Criteria=$usAcceptance" | Out-Null

$tasks = @(
    @{
        title = "Analyser les technologies pour la vue Carriere 3D constellation"
        desc = "En tant que developpeur frontend,<br>je veux analyser les technologies possibles pour creer une vue Carriere 3D interactive en forme de constellation,<br>afin de choisir une approche realiste, performante et adaptee au portfolio avant de commencer l'implementation.<br><br>Options a considerer : React avec CSS 3D, Three.js, React Three Fiber, Drei, etc.<br>Objectif : documenter pourquoi React Three Fiber avec Drei est recommande."
    },
    @{
        title = "Preparer l'architecture frontend de la vue Carriere 3D"
        desc = "En tant que developpeur frontend,<br>je veux preparer l'architecture frontend de la future vue Carriere 3D,<br>afin de separer clairement la scene, les donnees, les composants visuels et les futures interactions.<br><br>Architecture avec SceneConstellationCarriere, NoeudCarriere, LienCarriere, DetailCarriere, etc."
    },
    @{
        title = "Installer et configurer les dependances 3D necessaires"
        desc = "En tant que developpeur frontend,<br>je veux installer et configurer les dependances necessaires a la scene 3D Carriere,<br>afin de pouvoir utiliser React Three Fiber et Drei dans le portfolio."
    },
    @{
        title = "Creer la scene 3D vide navigable de la page Carriere"
        desc = "En tant que developpeur frontend,<br>je veux creer une premiere scene 3D vide et navigable pour la page Carriere,<br>afin de valider la base technique et visuelle avant d'ajouter les bulles, les liens et les donnees reelles.<br><br>Canvas avec fond sombre, camera, controles de navigation, lumiere de base."
    },
    @{
        title = "Ajouter les bulles de carriere dans la scene 3D"
        desc = "En tant que developpeur frontend,<br>je veux ajouter des bulles representant les carrieres principales de Cherif dans la scene 3D,<br>afin de commencer a visualiser les differentes dimensions de son profil sous forme de constellation."
    },
    @{
        title = "Ajouter les liens visuels entre les bulles de carriere"
        desc = "En tant que developpeur frontend,<br>je veux ajouter des liens visuels entre les bulles de la scene Carriere,<br>afin de donner une impression de constellation et de montrer que les differentes experiences de Cherif sont connectees."
    },
    @{
        title = "Ajouter les interactions de survol et de selection des bulles"
        desc = "En tant que developpeur frontend,<br>je veux ajouter des interactions de survol et de selection sur les bulles de carriere,<br>afin que le visiteur puisse comprendre quels elements sont interactifs et choisir une carriere a explorer."
    },
    @{
        title = "Ajouter le deplacement de camera vers la carriere selectionnee"
        desc = "En tant que developpeur frontend,<br>je veux ajouter un deplacement fluide de la camera vers la bulle selectionnee,<br>afin de creer un effet immersif de plongee dans la scene Carriere."
    },
    @{
        title = "Afficher les details de la carriere selectionnee"
        desc = "En tant que developpeur frontend,<br>je veux afficher les details associes a une carriere selectionnee,<br>afin que le visiteur puisse comprendre les experiences, competences et forces liees a cette dimension du profil de Cherif."
    },
    @{
        title = "Brancher les vraies donnees de carriere a la scene 3D"
        desc = "En tant que developpeur frontend,<br>je veux brancher les vraies donnees de carriere a la scene 3D,<br>afin que les bulles, les liens et les details affichent le contenu reel du portfolio."
    },
    @{
        title = "Optimiser la scene Carriere 3D pour le responsive et la performance"
        desc = "En tant que developpeur frontend,<br>je veux optimiser la scene Carriere 3D pour le responsive et la performance,<br>afin que l'experience reste fluide et utilisable sur differents appareils."
    },
    @{
        title = "Ajouter une alternative accessible a la scene Carriere 3D"
        desc = "En tant que developpeur frontend,<br>je veux ajouter une alternative accessible a la scene Carriere 3D,<br>afin que les visiteurs qui ne peuvent pas utiliser la scene 3D puissent quand meme consulter les informations de carriere."
    },
    @{
        title = "Ajouter les tests de la page Carriere 3D"
        desc = "En tant que developpeur frontend,<br>je veux ajouter des tests pour la page Carriere 3D,<br>afin de verifier que la page, les donnees et les interactions principales fonctionnent correctement."
    },
    @{
        title = "Mettre a jour le contexte projet pour la page Carriere 3D"
        desc = "En tant que developpeur frontend,<br>je veux mettre a jour le contexte projet apres l'ajout de la page Carriere 3D,<br>afin de conserver une documentation claire de l'architecture, des choix techniques et de l'etat actuel de la fonctionnalite."
    }
)

# Trouver les anciennes taches enfants de US 6 et les marquer comme Removed
Write-Host "Recherche des anciennes taches..."
$query = "Select [System.Id] From WorkItemLinks Where [Source].[System.Id] = $usId And [System.Links.LinkType] = 'System.LinkTypes.Hierarchy-Forward'"
$oldTasksJson = az boards query --wiql $query | ConvertFrom-Json

if ($oldTasksJson.Count -gt 0) {
    foreach ($link in $oldTasksJson) {
        $taskId = $link.target.id
        Write-Host "Suppression/Fermeture de la tache $taskId..."
        az boards work-item update --id $taskId --state "Removed" | Out-Null
    }
}

Write-Host "Creation des nouvelles taches..."
foreach ($task in $tasks) {
    Write-Host "Creation : $($task.title)"
    $newTask = az boards work-item create --title $task.title --type "Task" --description $task.desc | ConvertFrom-Json
    az boards work-item relation add --id $newTask.id --relation-type parent --target-id $usId | Out-Null
}

Write-Host "Termine!"
