// ==UserScript==
// @name         Autocompletar Códigos de Medicamentos
// @namespace    http://tampermonkey.net
// @version      1.0.8
// @description  Mostra lista suspensa com nomes de remédios e preenche o código
// @author       Eduardo Henck Marturano
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // TABELA DE MEDICAMENTOS E CÓDIGOS [NOME, CÓDIGO]
    const tabela = [
['ACETONIDO DE FLUOCINOLONA + POLIMIXINA B', '451639-2'],
['ACICLOVIR (200 MG)-(Comprimido)', '951116-0'],
['ACIDO ACETILSALICILICO (AAS) (100 MG)-(Comprimido)', '451027-0'],
['ACIDO FOLICO (0,2 mg/mL)-(Sol oral)', '241102-2'],
['ACIDO FOLICO (5 MG)-(Comprimido)', '451962-6'],
['ALBENDAZOL (40 mg/mL)-(Susp oral)', '241007-2'],
['ALBENDAZOL (400 mg)-(Comp mastig)', '241007-1'],
['ALENDRONATO DE SODIO (70 MG)-(Comprimido)', '011681-0'],
['ALGESTONA ACETOFENIDA + ESTRADIOL, ENANTATO (150 mg/mL + 10 mg/mL)-(Sol injet)', '240845-1'],
['ALOPURINOL (300 MG)-(Comprimido)', '007589-8'],
['AMIODARONA (200 MG)-(Comprimido)', '451630-9'],
['AMOXICILINA (250 MG / 5 ML)-(Susp oral)', '451196-0'],
['AMOXICILINA (500 MG)-(Comprimido)', '451186-2'],
['AMOXICILINA + CLAVULANATO DE POTASSIO ** (500 + 125 MG)-(COM)', '240102-2'],
['AMOXICILINA + CLAVULANATO DE POTASSIO ** (50 MG/ML + 12,5 MG/ML)-(Susp oral)', '009668-2'],
['ANLODIPINO (5 MG)-(Comprimido)', '010420-0'],
['ATENOLOL (50 mg)-(COM)', '240277-1'],
['AZITROMICINA (500 MG)-(Comprimido)', '951123-2'],
['AZITROMICINA (600 MG)-(Po p/ susp oral)', '951710-9'],
['BACLOFENO (10MG)-(COMPRIMIDO)', '240505-1'],
['BECLOMETASONA (200 MCG/DOSE)-(Spray oral)', '240602-5'],
['BECLOMETASONA (50 mcg)-(Spray oral)', '002462-3'],
['BISACODIL * (5 mg)-(Comprimido)', '458112-0'],
['BROMOPRIDA (4 MG/ ML - GOTAS)-(Sol oral conc)', '010604-1'],
['CAPTOPRIL (25 MG)-(Comprimido)', '451203-6'],
['CARBONATO DE CALCIO + VITAMINA D', '240033-1'],
['CARBONATO DE CALCIO (1250 MG)-(Comprimido)', '011595-4'],
['CARVEDILOL (12,5 MG)-(Comprimido)', '010601-7'],
['CARVEDILOL (6,25 MG)-(Comprimido)', '010603-3'],
['CEFALEXINA (250 MG / 5 ML)-(Susp oral)', '951210-7'],
['CEFALEXINA (500 MG)-(Comprimido)', '451208-7'],
['CEFUROXIMA (250 MG)-(Comprimido)', '240129-2'],
['CETOCONAZOL (2 %)-(Shampoo)', '240917-1'],
['CIPROFLOXACINO (500 MG)-(Comprimido)', '951382-0'],
['CLARITROMICINA (500 MG)-(Comprimido)', '951018-0'],
['CLINDAMICINA (300 MG)-(Comprimido)', '451960-0'],
['CLONIDINA (0,15 MG)-(Comprimido)', '451504-3'],
['CLOROQUINA (DIFOSFATO) (150 MG)-(Comprimido)', '951996-9'],
['COLECALCIFEROL (VITAMINA D3)', '240361-1'],
['DEXAMETASONA (1 mg/g)-(Creme)', '451512-4'],
['DEXCLORFENIRAMINA (2 MG)-(Comprimido)', '451631-7'],
['DEXCLORFENIRAMINA (2MG / 5ML)-(Sol oral)', '451632-5'],
['DIGOXINA (0,25 MG)-(Comprimido)', '451172-2'],
['DIPIRONA (500 MG / ML - GOTAS)-(Sol oral concent)', '451367-9'],
['DIPIRONA (500 MG)-(COM SIMP)', '241601-3'],
['DOMPERIDONA (1 MG/ML)-(Susp oral)', '008213-4'],
['DOXAZOSINA (2 MG)-(COM)', '240817-1'],
['DOXICICLINA (100 MG)-(Comprimido)', '451858-1'],
['ENALAPRIL (20 mg)-(Comprimido)', '240207-2'],
['ESPIRONOLACTONA (100 MG)-(Comprimido)', '011847-3'],
['ESPIRONOLACTONA (25 MG)-(Comprimido)', '011846-5'],
['ESTRADIOL + NORETIS. (1 MG + 0,5 MG) (Suprelle)', '002664-1'],
['ESTRADIOL, VALERATO (1 MG)-(Comprimido)', '002693-5'],
['ESTRIOL (1 MG/G)-(Creme vaginal)', '458059-0'],
['ETINILESTRADIOL + LEVONORGESTREL (Ciclo 21)', '458065-0'],
['FINASTERIDA (5 mg)-(COM)', '240829-1'],
['FLUCONAZOL (150 MG)-(Capsula)', '009084-6'],
['FUROSEMIDA (40 MG)-(Comprimido)', '451501-9'],
['GLIBENCLAMIDA (5 MG)-(Comprimido)', '451516-7'],
['GLICLAZIDA (30 MG)-(COM LIB PROL)', '451670-8'],
['GLICLAZIDA (60 MG)-(COM LIB PROL)', '240402-2'],
['GUACO (Mikania Glomerata Spreng)-(Solucao)', '240630-1'],
['HIDROCLOROTIAZIDA (25 MG)-(Comprimido)', '951034-1'],
['HIDROXIDO DE ALUMINIO (61,5 mg/ml)-(Susp oral)', '451674-0'],
['HIPOCLORITO DE SODIO (0,025)-(Solucao)', '951006-6'],
['DEXTRANA + HIPROMELOSE (COLIRIO LUBRIFICANTE)', '458103-0'],
['ITRACONAZOL * (100 MG)-(Capsula)', '951088-0'],
['IVERMECTINA (6mg)-(Comprimido)', '024010-9'],
['LEVODOPA + BENSERAZIDA (200 MG + 50 MG)', '011678-0'],
['LEVODOPA + CARBIDOPA (250MG + 25 MG)', '451377-6'],
['LEVOTIROXINA (100 MCG)-(Comprimido)', '007560-0'],
['LEVOTIROXINA (25 MCG)-(Comprimido)', '007560-8'],
['LEVOTIROXINA (50 MCG)-(Comprimido)', '007561-8'],
['LORATADINA (1 MG/ML)-(Xarope)', '011876-7'],
['LORATADINA (10 MG)-(Comp simp)', '011877-5'],
['LOSARTANA (50 MG)-(Comp revest)', '012291-8'],
['MANITOL (20% - 250 ML)-(Sol injet)', '007640-1'],
['METFORMINA (850 MG)-(Comprimido)', '451054-8'],
['METILDOPA (250 MG)-(Comprimido)', '951503-3'],
['METILDOPA (500 MG)-(Comprimido)', '451503-5'],
['METOCLOPRAMIDA (10 MG)-(Comprimido)', '451495-0'],
['METOPROLOL (25 MG)-(Comprimido)', '240282-1'],
['METOPROLOL (50 MG)-(Comprimido)', '240282-2'],
['METRONIDAZOL (10%)-(Creme vaginal)', '451620-1'],
['METRONIDAZOL (250 MG)-(Comprimido)', '451586-8'],
['METRONIDAZOL (40 mg/ml)-(Susp oral)', '451585-0'],
['MICONAZOL (2 %)-(Creme dermat)', '240917-0'],
['MICONAZOL (20 mg/g)-(Creme vaginal)', '451837-9'],
['MONONITRATO DE ISOSSORBIDA (20 mg)-(COM)', '240248-1'],
['NEOMICINA + BACITRACINA (5 MG + 250 UI)', '451383-0'],
['NIMESULIDA (100 MG)-(Comprimido)', '002793-1'],
['NISTATINA (100.000 UI/ML)-(Susp oral)', '451215-0'],
['NISTATINA (25.000UI/G)-(Creme vaginal)', '951702-8'],
['NITROFURANTOINA (100 MG)-(COM)', '240142-1'],
['NORETISTERONA (0,35 MG)-(Comprimido)', '451836-0'],
['OLEO MINERAL (PURO)-(Sol oral)', '451093-9'],
['OMEPRAZOL (20 MG)-(Capsula)', '006507-8'],
['ONDANSETRONA (4 mg)-(Comp dispers)', '240363-3'],
['ONDANSETRONA (8 mg)-(Comp dispers)', '240363-1'],
['ONDANSETRONA (2 mg/mL)-(Sol injet)', '240363-2'],
['OSELTAMIVIR (75 MG)-(Comprimido)', '999999-1'],
['PARACETAMOL (200 MG/ML)-(Sol oral concent)', '458068-0'],
['PARACETAMOL (500 MG)-(Comprimido)', '451662-7'],
['PERMANGANATO DE POTASSIO (100 MG)', '451082-3'],
['PERMETRINA (1% - 10 mg/mL)-(Locao)', '241010-1'],
['PERMETRINA (5% - 50 mg/mL)-(Locao)', '241010-2'],
['PQT-U HANSENIASE (ADULTO)', '242405-1'],
['PQT-U HANSENIASE (INFANTIL)', '242405-2'],
['PREDNISOLONA (3MG / ML)-(Sol oral)', '007590-1'],
['PREDNISONA (20 MG)-(Comprimido)', '451675-9'],
['PREDNISONA (5 MG)-(Comprimido)', '451222-2'],
['PROGESTERONA (200 MG)-(Capsula)', '240820-1'],
['PROMETAZINA (25 MG)-(Comprimido)', '451844-1'],
['PROPRANOLOL (40 MG)-(Comprimido)', '451505-1'],
['RETINOL + CALCIFEROL + OXIDO DE ZINCO', '451333-4'],
['SAIS PARA REIDRATACAO ORAL ()-(Po p/ sol oral)', '451591-4'],
['SALBUTAMOL (100MCG / DOSE)-(Spray oral)', '951093-7'],
['SECNIDAZOL (1 G)-(Comprimido)', '241011-1'],
['SIMETICONA * (DIMETICONA) (75 MG/ML)-(EMULSAO ORAL)', '011593-8'],
['SINVASTATINA (20 MG)-(Comprimido)', '458110-0'],
['SULFAMETOXAZOL + TRIMETOPRIMA (4% + 0,8%)', '451439-0'],
['SULFAMETOXAZOL + TRIMETOPRIMA (400/80 MG)', '451626-0'],
['SULFATO FERROSO (25 MG/ML Fe elementar)', '451592-2'],
['SULFATO FERROSO (40 MG)-(Comprimido)', '451593-0'],
['TIAMAZOL (5 MG)-(COM)', '240713-1'],
['TIAMINA (300 MG)-(Comprimido)', '451372-3'],
['TIBOLONA (2,5 MG)-(COM)', '240839-1'],
['TOBRAMICINA (3 MG/ML)-(Sol oftal)', '241317-1'],
['VARFARINA SODICA (5 MG)-(COM SIMP)', '241117-1'],
['VITAMINAS DO COMPLEXO B ()-(Comprimido)', '451483-7'],
['AGULHA PARA CANETA DE INSULINA (4 MM)', '241706-5'],
['CREME HIDRATANTE (OLEO AMENDOAS + UREIA)', '007301-1'],
['GLICOSIMETRO (Match II Okmeter)', '241701-5'],
['INSULINA NPH ( REFIL 3 Ml )', '240403-3'],
['INSULINA REGULAR ( REFIL 3 Ml )', '240404-2'],
['INSULINA HUMANA NPH (100 UI/ML) FRASCO', '451624-4'],
['INSULINA HUMANA REGULAR  (100 UI/ML) FRASCO', '451068-8'],
['CANETA INSULINA GLARGINA – REUTILIZAVEL', '241708-2'],
['INSULINA GLARGINA', '240412-2'],
['LANCETA UNIVERSAL ()-(Unidade)', '002912-8'],
['LANCETADOR ()-(Unidade)', '951703-6'],
['SERINGA PARA INSULINA 100U (100 UNIDADES)', '241704-5'],
['SERINGA PARA INSULINA 50U (50 UNIDADES)', '241704-4'],
['TIRA DE GLICEMIA (MATCH II)-(Unidade)', '241705-0'],
['CANETA P/ INSULINA - REUTILIZAVEL', '241708-1'],
['BENZILPENICILINA BENZATINA (1.200.000 UI)', '451223-0'],
['BENZILP. PROCAINA + POTASSICA (300/100.000 UI)', '451529-9'],
['CEFTRIAXONA (1 G)-(Sol injet)', '007634-7'],
['CLORETO DE SODIO (0,9% - 10 ML)-(Sol injet)', '451004-1'],
['ESTRADIOL + NORETISTERONA (5 MG + 50 MG) (MESIGYNA)', '951099-6'],
['HEPARINA SODICA (5000 UI - 0,25ML - SUBCUTANEA)', '009459-0'],
['MEDROXIPROGESTERONA (150 MG/ML)-(Sol injet)', '951017-1'],
['MEDROXIPROGESTERONA, ACETATO + ESTRADIOL, CIPIONATO (50 mg/mL + 10 mg/mL - AP 0,5 mL)-(SUSP INJ)', '240843-1'],
['ACIDO VALPROICO (250 MG)-(Comprimido)', '951010-4'],
['ACIDO VALPROICO (250MG / 5ML)-(Sol oral)', '451629-5'],
['ACIDO VALPROICO (500 MG)-(Comprimido)', '451509-4'],
['AMITRIPTILINA (25 MG)-(Comprimido)', '451451-9'],
['BIPERIDENO (2 MG)-(Comprimido)', '451846-8'],
['CARBAMAZEPINA (2%)-(Susp oral)', '451636-8'],
['CARBAMAZEPINA (200 MG)-(Comprimido)', '451380-6'],
['CARBONATO DE LITIO (300 MG)-(Comprimido)', '451849-2'],
['CLOMIPRAMINA (25 MG)-(Comprimido)', '951060-0'],
['CLONAZEPAM (2 MG)-(Comprimido)', '451663-5'],
['CLONAZEPAM (2,5 MG/ML)-(Sol oral concent)', '451664-3'],
['CLORPROMAZINA (100 MG)-(Comprimido)', '451016-5'],
['CLORPROMAZINA (25 MG)-(Comprimido)', '451851-4'],
['CLORPROMAZINA (4%)-(Sol oral concent)', '450011-9'],
['DIAZEPAM (10 MG)-(Comprimido)', '451496-9'],
['DIAZEPAM (5 MG)-(Comprimido)', '451494-2'],
['FENITOINA (100 MG)-(Comprimido)', '951001-5'],
['FENOBARBITAL (100 MG)-(Comprimido)', '451514-0'],
['FENOBARBITAL (4%)-(Sol oral concent)', '451055-6'],
['FLUOXETINA (20 MG)-(Comprimido)', '951053-8'],
['HALOPERIDOL (0,2%)-(Sol oral concent)', '451083-1'],
['HALOPERIDOL (1 MG)-(Comprimido)', '451015-7'],
['HALOPERIDOL (5 MG)-(Comprimido)', '451850-6'],
['IMIPRAMINA (25 MG)-(Comprimido)', '451848-4'],
['LEVOMEPROMAZINA (4%)-(Sol oral concent)', '951063-5'],
['LEVOMEPROMAZINA  (25 MG)-(Comprimido)', '241626-2'],
['NALTREXONA (50 MG)-(Comprimido)', '951077-5'],
['NITRAZEPAM (5 MG)-(Comprimido)', '951216-6'],
['NORTRIPTILINA (25 MG)-(Comprimido)', '951068-6'],
['PERICIAZINA (1% INFANTIL)-(Sol oral concent)', '451453-5'],
['PERICIAZINA (4% ADULTO)-(Sol oral concent)', '451452-7'],
['RISPERIDONA (2 mg)-(Comprimido)', '010801-0'],
['SERTRALINA (50 MG)-(Comprimido)', '951071-6'],
['TIORIDAZINA (100 MG)-(Comprimido)', '951073-2'],
['TRAMADOL (50 MG)-(Comprimido)', '008925-2'],
['ACIDO ACETICO (2%)-(Sol top)', '458001-0'],
['ACIDO TRICLOROACETICO (60%)-(Sol top)', '458006-0'],
['ACIDO TRICLOROACETICO (80%)-(Sol top)', '458007-0'],
['ACIDO TRICLOROACETICO (90%)-(Sol top)', '458008-0'],
['CARVAO ATIVADO PO (10 G)-(Po oral)', '007303-3'],
['CLOREXIDINA DIGLUCONATO (0,2 % - 1.000 mL)-(Solucao aquosa)', '240924-2'],
['CLOREXIDINA DIGLUCONATO (0,2 % FR 120 mL)-(Solucao aquosa)', '240924-6'],
['DIETILTOLUAMIDA (DEET) - REPELENTE (10% -15%)-(Spray)', '241008-1'],
['FIXADOR DE LAMINAS ()-(Solucao)', '458022-0'],
['FORMOL SOLUCAO (10%)', '458023-0'],
['LUGOL FORTE ()-(Solucao)', '458026-0'],
['PROTETOR SOLAR (FPS 30 - 120 G)-(Locao)', '451057-0'],
['PVPI TOPICO ()-(Solucao)', '451548-5'],
['AGUA OXIGENADA (10 VOL)-(Solucao)', '451225-7'],
['ALCOOL ETILICO (70%)-(Solucao)', '451182-0'],
['BARBATIMAO (10% - 100 g)-(Creme)', '240922-2'],
['CALENDULA  (10% - 100 g)-(Creme)', '007298-8'],
['ACIDOS GRAXOS ESSENCIAIS + Vit A + Vit E * (AGE / LINIMENTO)', '007300-1'],
['PAPAINA (10 % - 100 g)-(Creme)', '680234-0'],
['PAPAINA (2 % - 100 g)-(Gel)', '680234-2'],
['PAPAINA (6 % - 100 g)-(Gel)', '680234-6'],
['PASTA DE UNNA (500G PT)-(Pasta)', '007303-8'],
['SULFADIAZINA DE PRATA (1% - 50G)-(Creme)', '007304-5'],
['SULFADIAZINA DE PRATA (1% - 400G)-(Creme)', '007305-4'],
['VASELINA (PURA)-(Liquido)', '451205-2'],
['VASELINA (PURA)-(Pomada)', '451109-9'],
['DISPOSITIVO INTRAUTERINO (COBRE)-(Unidade)', '451797-6'],
['ESPACADOR (Até 2a idade)-(Unidade)', '001000-1'],
['ESPACADOR (Mascara media)-(Unidade)', '001000-4'],
['ETONOGESTREL (68 mg)-(IMPLANTE SUBDERMICO)', '240828-1'],
['D-GLICOSE (75 G )-(Sol oral)', '241904-1'],
['LIDOCAINA (2%)-(Geleia)', '451190-0'],
['LEVONORGESTREL (52 mg)-(SISTEMA INTRAUTERINO)', '240807-2'],
['TESTE DE GRAVIDEZ ()-(Unidade)', '453783-7'],
['TESTE RAPIDO SARS-COV2 (COVID-19 Ag)', '685179-1'],
['TETRACAINA + FENILEFRINA (ANESTESICO COLIRIO)', '451117-0'],
['ACIDO TRANEXAMICO (50 mg/mL - AP 5 mL)-(Sol injet)', '241125-1'],
['ADENOSINA (3 mg/ml)-(Sol injet)', '240250-1'],
['ADRENALINA (1 MG/ML)-(Sol injet)', '451025-4'],
['AGUA DESTILADA ()-(Sol injet)', '451515-9'],
['AMIODARONA (50 MG/ML)-(Sol injet)', '451154-4'],
['ATROPINA (0,25 MG/ML)-(Sol injet)', '451041-6'],
['BICARBONATO DE SODIO (8,4% - 10 ML)-(Sol injet)', '451363-6'],
['BICARBONATO DE SODIO (8,4% - 250 ML)-(Sol injet)', '451136-6'],
['BROMOPRIDA (10 MG)-(Sol injet)', '010605-0'],
['CEFTRIAXONA ** (1 GRAMA - INTRAMUSCULAR)-(Po liof injet)', '240115-4'],
['CEFUROXIMA (250 mg)-(Comprimido)', '240129-2'],
['CETOPROFENO (1 mg/mL - Frasco 100 mL)-(Sol injet)', '240504-4'],
['CLORETO DE POTASSIO (19,1%)-(Sol injet)', '451871-9'],
['CLORETO DE SODIO (0,9% - 100ML)-(Sol injet)', '002707-9'],
['CLORETO DE SODIO (0,9% - 1000 ML)-(Sol injet)', '011662-4'],
['CLORETO DE SODIO (0,9% - 250ML)-(Sol injet)', '451643-0'],
['CLORETO DE SODIO (0,9% - 500ML)-(Sol injet)', '451006-8'],
['DESLANOSIDEO (0,2 MG/ML)-(Sol injet)', '451404-7'],
['DEXAMETASONA (4 MG/ML)-(Sol injet)', '451765-8'],
['DICLOFENACO (25 MG/ML)-(Sol injet)', '451634-1'],
['DIMENIDRINATO + PIRIDOXINA (50MG + 50MG / ML)', '451640-6'],
['DIPIRONA (500 MG / ML - 2 ML)-(Sol injet)', '451374-1'],
['DOPAMINA (5MG / ML)-(Sol injet)', '451759-3'],
['CIANOCOBALAMINA (1000 mcg)', '240355-1'],
['ESCOPOLAMINA (20 MG/ML)-(Sol injet)', '451672-4'],
['ESCOPOLAMINA + DIPIRONA (20 MG + 2500 MG)-(Sol injet)', '451059-9'],
['FLUMAZENIL (0,5 MG)-(Sol injet)', '007639-8'],
['FUROSEMIDA (10 MG/ML)-(Sol injet)', '451364-4'],
['GLICERINA (12% - CLISTER)-(Solucao)', '007636-3'],
['GLICOSE (SORO GLICOSADO) (GLICOSE 5% - 500ml)-(Sol injet)', '451217-6'],
['GLICOSE (25%)-(Sol injet)', '451156-0'],
['GLICOSE (50%)-(Solucao)', '451048-3'],
['GLUCONATO DE CALCIO (100 MG/ML)-(Sol injet)', '451035-1'],
['HIDRALAZINA (20 MG)-(Sol injet)', '007637-1'],
['HIDROCORTISONA (100 MG)-(Po liof injet + Sol dilu)', '451089-0'],
['HIDROCORTISONA (500 MG)-(Po liof injet + Sol dilu)', '451088-2'],
['HIDROXIDO DE POTASSIO (10%)-(Solucao)', '007501-1'],
['LIDOCAINA (2%)-(Sol injet)', '451022-0'],
['MEGLUMINA (ANTIMONIATO) (300 MG/ML)-(Sol injet)', '458111-0'],
['METILERGOMETRINA (0,2 MG/ML)-(Sol injet)', '451032-7'],
['METOCLOPRAMIDA (5 MG/ML)-(Sol injet)', '451362-8'],
['OMEPRAZOL (40 MG)-(Po liof injet + Sol dilu)', '007644-4'],
['PROMETAZINA (25 MG/ML)-(Sol injet)', '451530-2'],
['RANITIDINA (25 MG/ML)-(Sol injet)', '451033-5'],
['RINGER COM LACTATO ()-(Sol injet)', '451149-8'],
['SULFATO DE MAGNESIO  (1 MEQ/ML)-(Sol injet)', '451852-2'],
['SULFATO DE TERBUTALINA (0,5 MG/ML)-(Sol injet)', '451175-7'],
['TIAMINA (100 MG)-(Sol injet)', '451177-3'],
['VITAMINA K1 (FITOMENADIONA) (10 MG)-(Sol injet)', '007648-7'],
['VITAMINAS DO COMPLEXO B ()-(Sol injet)', '451118-8'],
['ISOSSORBIDA DINITRATO (5 MG)-(Comp sublingual)', '451108-0'],
['BIPERIDENO (5 MG/ML)-(Sol injet)', '451847-6'],
['CLORPROMAZINA (5 MG/ML)-(Sol injet)', '451057-2'],
['DIAZEPAM (5 MG/ML)-(Sol injet)', '451174-9'],
['FENITOINA (50 MG/ML)-(Sol injet)', '451678-3'],
['FENOBARBITAL (100 MG/ML)-(Sol injet)', '451365-2'],
['HALOPERIDOL (5 MG/ML)-(Sol injet)', '451391-1'],
['HALOPERIDOL (70,52 MG/ML DECANOATO)-(Sol injet)', '451892-1'],
['MIDAZOLAM (5 MG/ML - AP 3 ML)-(Sol injet)', '241608-2'],
['MIDAZOLAM (5 MG/ML - AP 10 ML)-(Sol injet)', '451921-9'],
['MORFINA, SULFATO (10 MG/ML)-(Sol injet)', '012593-3'],
['TRAMADOL (100 MG)-(Sol injet)', '007647-9']
];

    let dropdown = null;
    let campoAtual = null;

    function criarDropdown() {
        dropdown = document.createElement('div');
        dropdown.style.cssText = `
            position: absolute;
            z-index: 999999;
            background: #ffffff;
            border: 1px solid #ccc;
            border-radius: 4px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.15);
            max-height: 200px;
            overflow-y: auto;
            font-family: sans-serif;
            font-size: 13px;
            display: none;
        `;
        document.body.appendChild(dropdown);
    }

    function mostrarSugestoes(input) {
        const termo = input.value.toLowerCase().trim();
        if (!termo) {
            dropdown.style.display = 'none';
            return;
        }

        // item[0] é o nome e item[1] é o código
        const filtrados = tabela.filter(item =>
            item[0].toLowerCase().includes(termo) || item[1].includes(termo)
        );

        if (filtrados.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        dropdown.innerHTML = '';
        filtrados.forEach(item => {
            const opcao = document.createElement('div');
            opcao.textContent = `${item[0]} → [${item[1]}]`;
            opcao.style.cssText = 'padding: 6px 10px; cursor: pointer; border-bottom: 1px solid #eee; color: #222;';
            opcao.onmouseover = () => opcao.style.background = '#e8f0fe';
            opcao.onmouseout = () => opcao.style.background = '#ffffff';
            opcao.onmousedown = (e) => {
                e.preventDefault();
                preencherCampo(input, item[1]);
                dropdown.style.display = 'none';
            };
            dropdown.appendChild(opcao);
        });

        const rect = input.getBoundingClientRect();
        dropdown.style.left = (rect.left + window.scrollX) + 'px';
        dropdown.style.top = (rect.bottom + window.scrollY) + 'px';
        dropdown.style.width = Math.max(rect.width, 250) + 'px';
        dropdown.style.display = 'block';
    }

    function preencherCampo(input, valor) {
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        if (nativeInputValueSetter) {
            nativeInputValueSetter.call(input, valor);
        } else {
            input.value = valor;
        }
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
    }

    criarDropdown();

    document.addEventListener('input', (e) => {
        if (e.target.tagName === 'INPUT' && e.target.getAttribute('fieldname') === 'medicamento') {
        /*
        // verificação genérica, esta versão atribui o script para todos os campos de texto da página 
        //if (e.target.tagName === 'INPUT' && (e.target.type === 'text' || e.target.type === 'search' || !e.target.type)) {
        */
            campoAtual = e.target;
            mostrarSugestoes(e.target);
        }
    });

    document.addEventListener('focusout', () => {
        setTimeout(() => { if (dropdown) dropdown.style.display = 'none'; }, 150);
    });
})();
