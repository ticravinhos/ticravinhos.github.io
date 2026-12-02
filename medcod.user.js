// ==UserScript==
// @name         Autocompletar Códigos de Medicamentos
// @namespace    http://tampermonkey.net
// @version      1.0.1
// @description  Mostra lista suspensa com nomes de remédios e preenche o código
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // TABELA DE MEDICAMENTOS E CÓDIGOS
    const tabela = [
{ nome: 'ACETONIDO DE FLUOCINOLONA + POLIMIXINA B', codigo: '451639-2' },
{ nome: 'ACICLOVIR (200 MG)-(Comprimido) ', codigo: '951116-0' },
{ nome: 'ACIDO ACETILSALICILICO (100 MG)-(Comprimido) ', codigo: '451027-0' },
{ nome: 'ACIDO FOLICO (0,2 mg/mL)-(Sol oral) ', codigo: '241102-2' },
{ nome: 'ACIDO FOLICO (5 MG)-(Comprimido) ', codigo: '451962-6' },
{ nome: 'ALBENDAZOL (40 mg/mL)-(Susp oral) ', codigo: '241007-2' },
{ nome: 'ALBENDAZOL (400 mg)-(Comp mastig) ', codigo: '241007-1' },
{ nome: 'ALENDRONATO DE SÓDIO (70 MG)-(Comprimido)', codigo: '011681-0' },
{ nome: 'ALGESTONA ACETOFENIDA + ESTRADIOL, ENANTATO (150 mg/mL + 10 mg/mL)-(Sol injet)', codigo: '240845-1' },
{ nome: 'ALOPURINOL (300 MG)-(Comprimido) ', codigo: '007589-8' },
{ nome: 'AMIODARONA (200 MG)-(Comprimido) ', codigo: '451630-9' },
{ nome: 'AMOXICILINA (250 MG / 5 ML)-(Susp oral) ', codigo: '451196-0' },
{ nome: 'AMOXICILINA (500 MG)-(Comprimido) ', codigo: '451186-2' },
{ nome: 'AMOXICILINA + CLAVULANATO DE POTÁSSIO ** (500 + 125 MG)-(COM)', codigo: '240102-2' },
{ nome: 'AMOXICILINA + CLAVULANATO DE POTÁSSIO ** (50 MG/ML + 12,5 MG/ML)-(Susp oral)', codigo: '009668-2' },
{ nome: 'ANLODIPINO (5 MG)-(Comprimido) ', codigo: '010420-0' },
{ nome: 'ATENOLOL (50 mg)-(COM) ', codigo: '240277-1' },
{ nome: 'AZITROMICINA (500 MG)-(Comprimido)', codigo: '951123-2' },
{ nome: 'BACLOFENO (10MG)-(COMPRIMIDO)', codigo: '240505-1' },
{ nome: 'BECLOMETASONA (200 MCG/DOSE)-(Spray oral) ', codigo: '240602-5' },
{ nome: 'BECLOMETASONA (50 mcg)-(Spray oral) ', codigo: '002462-3' },
{ nome: 'BISACODIL * (5 mg)-(Comprimido)', codigo: '458112-0' },
{ nome: 'BROMOPRIDA (4 MG/ ML - GOTAS)-(Sol oral conc) ', codigo: '010604-1' },
{ nome: 'CAPTOPRIL (25 MG)-(Comprimido) ', codigo: '451203-6' },
{ nome: 'CARBONATO DE CALCIO + VITAMINA D', codigo: '240033-1' },
{ nome: 'CARBONATO DE CALCIO (1250 MG)-(Comprimido) ', codigo: '011595-4' },
{ nome: 'CARVEDILOL (12,5 MG)-(Comprimido) ', codigo: '010601-7' },
{ nome: 'CARVEDILOL (6,25 MG)-(Comprimido) ', codigo: '010603-3' },
{ nome: 'CEFALEXINA (250 MG / 5 ML)-(Susp oral) ', codigo: '951210-7' },
{ nome: 'CEFALEXINA (500 MG)-(Comprimido) ', codigo: '451208-7' },
{ nome: 'CEFUROXIMA (250 MG)-(Comprimido) ', codigo: '240129-2' },
{ nome: 'CETOCONAZOL (2 %)-(Shampoo) ', codigo: '240917-1' },
{ nome: 'CIPROFLOXACINO (500 MG)-(Comprimido) ', codigo: '951382-0' },
{ nome: 'CLARITROMICINA (500 MG)-(Comprimido) ', codigo: '951018-0' },
{ nome: 'CLINDAMICINA (300 MG)-(Comprimido)', codigo: '451960-0' },
{ nome: 'CLONIDINA (0,15 MG)-(Comprimido) ', codigo: '451504-3' },
{ nome: 'CLOROQUINA (DIFOSFATO) (150 MG)-(Comprimido) ', codigo: '951996-9' },
{ nome: 'COLECALCIFEROL (VITAMINA D3)', codigo: '240361-1' },
{ nome: 'DEXAMETASONA (1 mg/g)-(Creme) ', codigo: '451512-4' },
{ nome: 'DEXCLORFENIRAMINA (2 MG)-(Comprimido) ', codigo: '451631-7' },
{ nome: 'DEXCLORFENIRAMINA (2MG / 5ML)-(Sol oral) ', codigo: '451632-5' },
{ nome: 'DIGOXINA (0,25 MG)-(Comprimido) ', codigo: '451172-2' },
{ nome: 'DIPIRONA (500 MG / ML - GOTAS)-(Sol oral concent) ', codigo: '451367-9' },
{ nome: 'DIPIRONA (500 MG)-(COM SIMP) ', codigo: '241601-3' },
{ nome: 'DOMPERIDONA (1 MG/ML)-(Susp oral) ', codigo: '008213-4' },
{ nome: 'DOXAZOSINA (2 MG)-(COM) ', codigo: '240817-1' },
{ nome: 'DOXICICLINA (100 MG)-(Comprimido) ', codigo: '451858-1' },
{ nome: 'ENALAPRIL (20 mg)-(Comprimido) ', codigo: '240207-2' },
{ nome: 'ESPIRONOLACTONA (100 MG)-(Comprimido) ', codigo: '011847-3' },
{ nome: 'ESPIRONOLACTONA (25 MG)-(Comprimido) ', codigo: '011846-5' },
{ nome: 'ESTRADIOL + NORETIS. (1 MG + 0,5 MG) (Suprelle)', codigo: '002664-1' },
{ nome: 'ESTRADIOL, VALERATO (1 MG)-(Comprimido) ', codigo: '002693-5' },
{ nome: 'ESTRIOL (1 MG/G)-(Creme vaginal) ', codigo: '458059-0' },
{ nome: 'ETINILESTRADIOL + LEVONORGESTREL (Ciclo 21)', codigo: '458065-0' },
{ nome: 'FINASTERIDA (5 mg)-(COM) ', codigo: '240829-1' },
{ nome: 'FLUCONAZOL (150 MG)-(Capsula) ', codigo: '009084-6' },
{ nome: 'FUROSEMIDA (40 MG)-(Comprimido) ', codigo: '451501-9' },
{ nome: 'GLIBENCLAMIDA (5 MG)-(Comprimido) ', codigo: '451516-7' },
{ nome: 'GLICLAZIDA (30 MG)-(COM LIB PROL) ', codigo: '451670-8' },
{ nome: 'GLICLAZIDA (60 MG)-(COM LIB PROL) ', codigo: '240402-2' },
{ nome: 'GUACO (Mikania Glomerata Spreng)-(Solucao)', codigo: '240630-1' },
{ nome: 'HIDROCLOROTIAZIDA (25 MG)-(Comprimido) ', codigo: '951034-1' },
{ nome: 'HIDROXIDO DE ALUMINIO (61,5 mg/ml)-(Susp oral) ', codigo: '451674-0' },
{ nome: 'HIPOCLORITO DE SODIO (0,025)-(Solucao) ', codigo: '951006-6' },
{ nome: 'ITRACONAZOL * (100 MG)-(Capsula)', codigo: '951088-0' },
{ nome: 'IVERMECTINA (6mg)-(Comprimido) ', codigo: '024010-9' },
{ nome: 'LEVODOPA + BENSERAZIDA (200 MG + 50 MG)', codigo: '011678-0' },
{ nome: 'LEVODOPA + CARBIDOPA (250MG + 25 MG)', codigo: '451377-6' },
{ nome: 'LEVOTIROXINA (100 MCG)-(Comprimido) ', codigo: '007560-0' },
{ nome: 'LEVOTIROXINA (25 MCG)-(Comprimido) ', codigo: '007560-8' },
{ nome: 'LEVOTIROXINA (50 MCG)-(Comprimido) ', codigo: '007561-8' },
{ nome: 'LORATADINA (1 MG/ML)-(Xarope) ', codigo: '011876-7' },
{ nome: 'LORATADINA (10 MG)-(Comp simp) ', codigo: '011877-5' },
{ nome: 'LOSARTANA (50 MG)-(Comp revest) ', codigo: '012291-8' },
{ nome: 'MANITOL (20% - 250 ML)-(Sol injet) ', codigo: '007640-1' },
{ nome: 'METFORMINA (850 MG)-(Comprimido) ', codigo: '451054-8' },
{ nome: 'METILDOPA (250 MG)-(Comprimido) ', codigo: '951503-3' },
{ nome: 'METILDOPA (500 MG)-(Comprimido) ', codigo: '451503-5' },
{ nome: 'METOCLOPRAMIDA (10 MG)-(Comprimido) ', codigo: '451495-0' },
{ nome: 'METOPROLOL (25 MG)-(Comprimido)', codigo: '240282-1' },
{ nome: 'METOPROLOL (50 MG)-(Comprimido)', codigo: '240282-2' },
{ nome: 'METRONIDAZOL (10%)-(Creme vaginal) ', codigo: '451620-1' },
{ nome: 'METRONIDAZOL (250 MG)-(Comprimido) ', codigo: '451586-8' },
{ nome: 'METRONIDAZOL (40 mg/ml)-(Susp oral) ', codigo: '451585-0' },
{ nome: 'MICONAZOL (2 %)-(Creme dermat) ', codigo: '240917-0' },
{ nome: 'MICONAZOL (20 mg/g)-(Creme vaginal) ', codigo: '451837-9' },
{ nome: 'MONONITRATO DE ISOSSORBIDA (20 mg)-(COM) ', codigo: '240248-1' },
{ nome: 'NEOMICINA + BACITRACINA (5 MG + 250 UI)', codigo: '451383-0' },
{ nome: 'NIMESULIDA (100 MG)-(Comprimido)', codigo: '002793-1' },
{ nome: 'NISTATINA (100.000 UI/ML)-(Susp oral) ', codigo: '451215-0' },
{ nome: 'NISTATINA (25.000UI/G)-(Creme vaginal) ', codigo: '951702-8' },
{ nome: 'NITROFURANTOÍNA (100 MG)-(COM) ', codigo: '240142-1' },
{ nome: 'NORETISTERONA (0,35 MG)-(Comprimido) ', codigo: '451836-0' },
{ nome: 'OLEO MINERAL (PURO)-(Sol oral) ', codigo: '451093-9' },
{ nome: 'OMEPRAZOL (20 MG)-(Capsula) ', codigo: '006507-8' },
{ nome: 'ONDANSETRONA (4 mg)-(Comp dispers)', codigo: '240363-3' },
{ nome: 'ONDANSETRONA (8 mg)-(Comp dispers)', codigo: '240363-1' },
{ nome: 'ONDANSETRONA (2 mg/mL)-(Sol injet)', codigo: '240363-2' },
{ nome: 'OSELTAMIVIR (75 MG)-(Comprimido) ', codigo: '999999-1' },
{ nome: 'PARACETAMOL (200 MG/ML)-(Sol oral concent) ', codigo: '458068-0' },
{ nome: 'PARACETAMOL (500 MG)-(Comprimido) ', codigo: '451662-7' },
{ nome: 'PERMANGANATO DE POTASSIO (100 MG)', codigo: '451082-3' },
{ nome: 'PERMETRINA (1% - 10 mg/mL)-(Locao) ', codigo: '241010-1' },
{ nome: 'PERMETRINA (5% - 50 mg/mL)-(Locao) ', codigo: '241010-2' },
{ nome: 'PREDNISOLONA (3MG / ML)-(Sol oral) ', codigo: '007590-1' },
{ nome: 'PREDNISONA (20 MG)-(Comprimido) ', codigo: '451675-9' },
{ nome: 'PREDNISONA (5 MG)-(Comprimido) ', codigo: '451222-2' },
{ nome: 'PROGESTERONA (200 MG)-(Capsula) ', codigo: '240820-1' },
{ nome: 'PROMETAZINA (25 MG)-(Comprimido) ', codigo: '451844-1' },
{ nome: 'PROPRANOLOL (40 MG)-(Comprimido) ', codigo: '451505-1' },
{ nome: 'RETINOL + CALCIFEROL + OXIDO DE ZINCO', codigo: '451333-4' },
{ nome: 'SAIS PARA REIDRATACAO ORAL ()-(Po p/ sol oral) ', codigo: '451591-4' },
{ nome: 'SALBUTAMOL (100MCG / DOSE)-(Spray oral) ', codigo: '951093-7' },
{ nome: 'SECNIDAZOL (1 G)-(Comprimido)', codigo: '241011-1' },
{ nome: 'SIMETICONA * (DIMETICONA) (75 MG/ML)-(EMULSÃO ORAL)', codigo: '011593-8' },
{ nome: 'SINVASTATINA (20 MG)-(Comprimido) ', codigo: '458110-0' },
{ nome: 'SULFAMETOXAZOL + TRIMETOPRIMA (4% + 0,8%)', codigo: '451439-0' },
{ nome: 'SULFAMETOXAZOL + TRIMETOPRIMA (400/80 MG)', codigo: '451626-0' },
{ nome: 'SULFATO FERROSO (25 MG/ML Fe elementar)', codigo: '451592-2' },
{ nome: 'SULFATO FERROSO (40 MG)-(Comprimido) ', codigo: '451593-0' },
{ nome: 'TIAMAZOL (5 MG)-(COM) ', codigo: '240713-1' },
{ nome: 'TIAMINA (300 MG)-(Comprimido) ', codigo: '451372-3' },
{ nome: 'TIBOLONA (2,5 MG)-(COM)', codigo: '240839-1' },
{ nome: 'TOBRAMICINA (3 MG/ML)-(Sol oftal) ', codigo: '241317-1' },
{ nome: 'VARFARINA SÓDICA (5 MG)-(COM SIMP) ', codigo: '241117-1' },
{ nome: 'VITAMINAS DO COMPLEXO B ()-(Comprimido) ', codigo: '451483-7' },
{ nome: 'AGULHA PARA CANETA DE INSULINA (4 MM)', codigo: '241706-5 ' },
{ nome: 'CREME HIDRATANTE (ÓLEO AMÊNDOAS + URÉIA) ', codigo: '007301-1' },
{ nome: 'GLICOSIMETRO (Match II Okmeter)', codigo: '241701-5' },
{ nome: 'INSULINA NPH ( REFIL 3 Ml )', codigo: '240403-3' },
{ nome: 'INSULINA REGULAR ( REFIL 3 Ml )', codigo: '240404-2' },
{ nome: 'INSULINA HUMANA NPH (100 UI/ML) FRASCO', codigo: '451624-4' },
{ nome: 'INSULINA HUMANA REGULAR  (100 UI/ML) FRASCO', codigo: '451068-8' },
{ nome: 'CANETA INSULINA GLARGINA – REUTILIZÁVEL', codigo: '241708-2' },
{ nome: 'INSULINA GLARGINA', codigo: '240412-2' },
{ nome: 'LANCETA UNIVERSAL ()-(Unidade) ', codigo: '002912-8' },
{ nome: 'LANCETADOR ()-(Unidade) ', codigo: '951703-6' },
{ nome: 'SERINGA PARA INSULINA 100U (100 UNIDADES)', codigo: '241704-5' },
{ nome: 'SERINGA PARA INSULINA 50U (50 UNIDADES)', codigo: '241704-4' },
{ nome: 'TIRA DE GLICEMIA (MATCH II)-(Unidade) ', codigo: '241705-0' },
{ nome: 'CANETA P/ INSULINA - REUTILIZÁVEL', codigo: '241708-1 ' },
{ nome: 'BENZILPENICILINA BENZATINA (1.200.000 UI)', codigo: '451223-0' },
{ nome: 'BENZILP. PROCAÍNA + POTÁSSICA (300/100.000 UI)', codigo: '451529-9' },
{ nome: 'CEFTRIAXONA (1 G)-(Sol injet) ', codigo: '007634-7' },
{ nome: 'CLORETO DE SÓDIO (0,9% - 10 ML)-(Sol injet) ', codigo: '451004-1' },
{ nome: 'ESTRADIOL + NORETISTERONA (5 MG + 50 MG)', codigo: '951099-6' },
{ nome: 'HEPARINA SÓDICA (5000 UI - 0,25ML - SUBCUTANEA)', codigo: '009459-0' },
{ nome: 'MEDROXIPROGESTERONA (150 MG/ML)-(Sol injet) ', codigo: '951017-1' },
{ nome: 'MEDROXIPROGESTERONA, ACETATO + ESTRADIOL, CIPIONATO (50 mg/mL + 10 mg/mL - AP 0,5 mL)-(SUSP INJ)', codigo: '240843-1' },
{ nome: 'ACIDO VALPROICO (250 MG)-(Comprimido) ', codigo: '951010-4' },
{ nome: 'ACIDO VALPROICO (250MG / 5ML)-(Sol oral) ', codigo: '451629-5' },
{ nome: 'ACIDO VALPROICO (500 MG)-(Comprimido) ', codigo: '451509-4' },
{ nome: 'AMITRIPTILINA (25 MG)-(Comprimido) ', codigo: '451451-9' },
{ nome: 'BIPERIDENO (2 MG)-(Comprimido) ', codigo: '451846-8' },
{ nome: 'CARBAMAZEPINA (2%)-(Susp oral) ', codigo: '451636-8' },
{ nome: 'CARBAMAZEPINA (200 MG)-(Comprimido) ', codigo: '451380-6' },
{ nome: 'CARBONATO DE LITIO (300 MG)-(Comprimido) ', codigo: '451849-2' },
{ nome: 'CLOMIPRAMINA (25 MG)-(Comprimido) ', codigo: '951060-0' },
{ nome: 'CLONAZEPAM (2 MG)-(Comprimido) ', codigo: '451663-5' },
{ nome: 'CLONAZEPAM (2,5 MG/ML)-(Sol oral concent) ', codigo: '451664-3' },
{ nome: 'CLORPROMAZINA (100 MG)-(Comprimido) ', codigo: '451016-5' },
{ nome: 'CLORPROMAZINA (25 MG)-(Comprimido) ', codigo: '451851-4' },
{ nome: 'CLORPROMAZINA (4%)-(Sol oral concent) ', codigo: '450011-9' },
{ nome: 'DIAZEPAM (10 MG)-(Comprimido) ', codigo: '451496-9' },
{ nome: 'DIAZEPAM (5 MG)-(Comprimido) ', codigo: '451494-2' },
{ nome: 'FENITOÍNA (100 MG)-(Comprimido) ', codigo: '951001-5' },
{ nome: 'FENOBARBITAL (100 MG)-(Comprimido) ', codigo: '451514-0' },
{ nome: 'FENOBARBITAL (4%)-(Sol oral concent) ', codigo: '451055-6' },
{ nome: 'FLUOXETINA (20 MG)-(Comprimido) ', codigo: '951053-8' },
{ nome: 'HALOPERIDOL (0,2%)-(Sol oral concent) ', codigo: '451083-1' },
{ nome: 'HALOPERIDOL (1 MG)-(Comprimido) ', codigo: '451015-7' },
{ nome: 'HALOPERIDOL (5 MG)-(Comprimido) ', codigo: '451850-6' },
{ nome: 'IMIPRAMINA (25 MG)-(Comprimido) ', codigo: '451848-4' },
{ nome: 'LEVOMEPROMAZINA (4%)-(Sol oral concent) ', codigo: '951063-5' },
{ nome: 'LEVOMEPROMAZINA  (25 MG)-(Comprimido) ', codigo: '241626-2' },
{ nome: 'NALTREXONA (50 MG)-(Comprimido) ', codigo: '951077-5' },
{ nome: 'NITRAZEPAM (5 MG)-(Comprimido) ', codigo: '951216-6' },
{ nome: 'NORTRIPTILINA (25 MG)-(Comprimido) ', codigo: '951068-6' },
{ nome: 'PERICIAZINA (1% INFANTIL)-(Sol oral concent) ', codigo: '451453-5' },
{ nome: 'PERICIAZINA (4% ADULTO)-(Sol oral concent) ', codigo: '451452-7' },
{ nome: 'RISPERIDONA (2 mg)-(Comprimido) ', codigo: '010801-0' },
{ nome: 'SERTRALINA (50 MG)-(Comprimido) ', codigo: '951071-6' },
{ nome: 'TIORIDAZINA (100 MG)-(Comprimido) ', codigo: '951073-2' },
{ nome: 'TRAMADOL (50 MG)-(Comprimido) ', codigo: '008925-2' },
{ nome: 'ACIDO ACETICO (2%)-(Sol top) ', codigo: '458001-0' },
{ nome: 'ACIDO TRICLOROACETICO (60%)-(Sol top) ', codigo: '458006-0' },
{ nome: 'ACIDO TRICLOROACETICO (80%)-(Sol top) ', codigo: '458007-0' },
{ nome: 'ACIDO TRICLOROACETICO (90%)-(Sol top) ', codigo: '458008-0' },
{ nome: 'CARVÃO ATIVADO PÓ  (10 G)-(Po oral) ', codigo: '007303-3' },
{ nome: 'CLOREXIDINA DIGLUCONATO (0,5 %)-(Solucao) ', codigo: '240924-5' },
{ nome: 'FIXADOR DE LAMINAS ()-(Solucao) ', codigo: '458022-0' },
{ nome: 'LUGOL FORTE ()-(Solucao) ', codigo: '458026-0' },
{ nome: 'PROTETOR SOLAR (FPS 30 - 120 G)-(Locao) ', codigo: '451057-0' },
{ nome: 'PVPI TOPICO ()-(Solucao) ', codigo: '451548-5' },
{ nome: 'AGUA OXIGENADA (10 VOL)-(Solucao) ', codigo: '451225-7' },
{ nome: 'ALCOOL ETILICO (70%)-(Solucao) ', codigo: '451182-0' },
{ nome: 'BARBATIMÃO (10% - 100 g)-(Creme) ', codigo: '240922-2' },
{ nome: 'CALENDULA  (10% - 100 g)-(Creme) ', codigo: '007298-8' },
{ nome: 'LINIMENTO (ACIDOS GRAXOS ESSENCIAIS)', codigo: '007300-1' },
{ nome: 'PAPAINA (10 % - 100 g)-(Creme) ', codigo: '680234-0' },
{ nome: 'PAPAINA (2 % - 100 g)-(Gel) ', codigo: '680234-2' },
{ nome: 'PAPAINA (6 % - 100 g)-(Gel) ', codigo: '680234-6' },
{ nome: 'PASTA DE UNNA (500G PT)-(Pasta) ', codigo: '007303-8' },
{ nome: 'SULFADIAZINA DE PRATA (1% - 400G)-(Creme) ', codigo: '007305-4' },
{ nome: 'VASELINA (PURA)-(Liquido) ', codigo: '451205-2' },
{ nome: 'VASELINA (PURA)-(Pomada) ', codigo: '451109-9' },
{ nome: 'DISPOSITIVO INTRAUTERINO (COBRE)-(Unidade) ', codigo: '451797-6' },
{ nome: 'ESPAÇADOR (Até 2a idade)-(Unidade) ', codigo: '001000-1' },
{ nome: 'ESPAÇADOR (Máscara média)-(Unidade) ', codigo: '001000-4' },
{ nome: 'ETONOGESTREL (68 mg)-(IMPLANTE SUBDÉRMICO)', codigo: '240828-1' },
{ nome: 'D-GLICOSE (75 G )-(Sol oral)', codigo: '241904-1' },
{ nome: 'LIDOCAÍNA (2%)-(Geleia)', codigo: '451190-0' },
{ nome: 'LEVONORGESTREL (52 mg)-(SISTEMA INTRAUTERINO)', codigo: '240807-2' },
{ nome: 'TESTE DE GRAVIDEZ ()-(Unidade) ', codigo: '453783-7' },
{ nome: 'TESTE RÁPIDO SARS-COV2 (COVID-19 Ag)', codigo: '685179-1' },
{ nome: 'TETRACAÍNA + FENILEFRINA (ANESTÉSICO COLIRIO)', codigo: '451117-0' },
{ nome: 'ADENOSINA (3 mg/ml)-(Sol injet) ', codigo: '240250-1' },
{ nome: 'ADRENALINA (1 MG/ML)-(Sol injet) ', codigo: '451025-4' },
{ nome: 'AGUA DESTILADA ()-(Sol injet) ', codigo: '451515-9' },
{ nome: 'AMIODARONA (50 MG/ML)-(Sol injet) ', codigo: '451154-4' },
{ nome: 'ATROPINA (0,25 MG/ML)-(Sol injet) ', codigo: '451041-6' },
{ nome: 'BICARBONATO DE SODIO (8,4% - 10 ML)-(Sol injet) ', codigo: '451363-6' },
{ nome: 'BICARBONATO DE SODIO (8,4% - 250 ML)-(Sol injet) ', codigo: '451136-6' },
{ nome: 'BROMOPRIDA (10 MG)-(Sol injet) ', codigo: '010605-0' },
{ nome: 'CEFTRIAXONA ** (1 GRAMA - INTRAMUSCULAR)-(Po liof injet)', codigo: '240115-4' },
{ nome: 'CEFUROXIMA (250 mg)-(Comprimido)', codigo: '240129-2' },
{ nome: 'CETOPROFENO (100 MG - ENDOVENOSO)-(Sol injet) ', codigo: '007635-5' },
{ nome: 'CLORETO DE POTASSIO (19,1%)-(Sol injet) ', codigo: '451871-9' },
{ nome: 'CLORETO DE SÓDIO (0,9% - 100ML)-(Sol injet) ', codigo: '002707-9' },
{ nome: 'CLORETO DE SÓDIO (0,9% - 1000 ML)-(Sol injet) ', codigo: '011662-4' },
{ nome: 'CLORETO DE SÓDIO (0,9% - 250ML)-(Sol injet) ', codigo: '451643-0' },
{ nome: 'CLORETO DE SÓDIO (0,9% - 500ML)-(Sol injet) ', codigo: '451006-8' },
{ nome: 'DESLANOSIDEO (0,2 MG/ML)-(Sol injet) ', codigo: '451404-7' },
{ nome: 'DEXAMETASONA (4 MG/ML)-(Sol injet) ', codigo: '451765-8' },
{ nome: 'DICLOFENACO (25 MG/ML)-(Sol injet) ', codigo: '451634-1' },
{ nome: 'DIMENIDRINATO + PIRIDOXINA (50MG + 50MG / ML)', codigo: '451640-6' },
{ nome: 'DIPIRONA (500 MG / ML - 2 ML)-(Sol injet) ', codigo: '451374-1' },
{ nome: 'DOPAMINA (5MG / ML)-(Sol injet) ', codigo: '451759-3' },
{ nome: 'CIANOCOBALAMINA (1000 mcg)', codigo: '240355-1' },
{ nome: 'FUROSEMIDA (10 MG/ML)-(Sol injet) ', codigo: '451364-4' },
{ nome: 'GLICERINA (12% - CLISTER)-(Solucao) ', codigo: '007636-3' },
{ nome: 'GLICOSE 5% -  500ml', codigo: '451217-6' },
{ nome: 'GLICOSE (25%)-(Sol injet) ', codigo: '451156-0' },
{ nome: 'GLICOSE (50%)-(Solucao) ', codigo: '451048-3' },
{ nome: 'GLUCONATO DE CALCIO (100 MG/ML)-(Sol injet) ', codigo: '451035-1' },
{ nome: 'HIDRALAZINA (20 MG)-(Sol injet) ', codigo: '007637-1' },
{ nome: 'HIDROCORTISONA (100 MG)-(Po liof injet + Sol dilu) ', codigo: '451089-0' },
{ nome: 'HIDROCORTISONA (500 MG)-(Po liof injet + Sol dilu) ', codigo: '451088-2' },
{ nome: 'HIDROXIDO DE POTÁSSIO (10%)-(Solucao) ', codigo: '007501-1' },
{ nome: 'ESCOPOLAMINA + DIPIRONA (20 MG + 2500 MG)-(Sol injet) ', codigo: '451059-9' },
{ nome: 'ESCOPOLAMINA (20 MG/ML)-(Sol injet)', codigo: '451672-4' },
{ nome: 'LIDOCAINA (2%)-(Sol injet) ', codigo: '451022-0' },
{ nome: 'MEGLUMINA (ANTIMONIATO) (300 MG/ML)-(Sol injet) ', codigo: '458111-0' },
{ nome: 'METILERGOMETRINA (0,2 MG/ML)-(Sol injet) ', codigo: '451032-7' },
{ nome: 'METOCLOPRAMIDA (5 MG/ML)-(Sol injet) ', codigo: '451362-8' },
{ nome: 'OMEPRAZOL (40 MG)-(Po liof injet + Sol dilu) ', codigo: '007644-4' },
{ nome: 'PROMETAZINA (25 MG/ML)-(Sol injet) ', codigo: '451530-2' },
{ nome: 'RANITIDINA (25 MG/ML)-(Sol injet) ', codigo: '451033-5' },
{ nome: 'RINGER COM LACTATO ()-(Sol injet) ', codigo: '451149-8' },
{ nome: 'SULFATO DE MAGNESIO  (1 MEQ/ML)-(Sol injet) ', codigo: '451852-2' },
{ nome: 'SULFATO DE TERBUTALINA (0,5 MG/ML)-(Sol injet)', codigo: '451175-7' },
{ nome: 'TIAMINA (100 MG)-(Sol injet) ', codigo: '451177-3' },
{ nome: 'VITAMINA K1 (FITOMENADIONA) (10 MG)-(Sol injet) ', codigo: '007648-7' },
{ nome: 'VITAMINAS DO COMPLEXO B ()-(Sol injet) ', codigo: '451118-8' },
{ nome: 'ISOSSORBIDA DINITRATO (5 MG)-(Comp sublingual) ', codigo: '451108-0' },
{ nome: 'BIPERIDENO (5 MG/ML)-(Sol injet) ', codigo: '451847-6' },
{ nome: 'CLORPROMAZINA (5 MG/ML)-(Sol injet) ', codigo: '451057-2' },
{ nome: 'DIAZEPAM (5 MG/ML)-(Sol injet) ', codigo: '451174-9' },
{ nome: 'FENITOÍNA (50 MG/ML)-(Sol injet) ', codigo: '451678-3' },
{ nome: 'FENOBARBITAL (100 MG/ML)-(Sol injet) ', codigo: '451365-2' },
{ nome: 'HALOPERIDOL (5 MG/ML)-(Sol injet) ', codigo: '451391-1' },
{ nome: 'HALOPERIDOL (70,52 MG/ML DECANOATO)-(Sol injet) ', codigo: '451892-1' },
{ nome: 'MIDAZOLAM (5 MG/ML)-(Sol injet) ', codigo: '451921-9' },
{ nome: 'MORFINA, SULFATO (10 MG/ML)-(Sol injet) ', codigo: '012593-3' },
{ nome: 'TRAMADOL (100 MG)-(Sol injet) ', codigo: '007647-9' }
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

        const filtrados = tabela.filter(item =>
            item.nome.toLowerCase().includes(termo) || item.codigo.includes(termo)
        );

        if (filtrados.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        dropdown.innerHTML = '';
        filtrados.forEach(item => {
            const opcao = document.createElement('div');
            opcao.textContent = `${item.nome} → [${item.codigo}]`;
            opcao.style.cssText = 'padding: 6px 10px; cursor: pointer; border-bottom: 1px solid #eee; color: #222;';
            opcao.onmouseover = () => opcao.style.background = '#e8f0fe';
            opcao.onmouseout = () => opcao.style.background = '#ffffff';
            opcao.onmousedown = (e) => {
                e.preventDefault();
                preencherCampo(input, item.codigo);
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
