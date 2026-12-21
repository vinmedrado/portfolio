# -*- coding: utf-8 -*-
import re,json,html as H
from cases import for_lang
old=open('index.old.html',encoding='utf-8').read()
CSP=re.search(r'<meta content="default-src[^>]*>',old).group(0)
ICON='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>'
EMAIL='vinicius.medrado@outlook.com'
L={
'pt':dict(file='index.html',hl='pt-BR',pdf='Vinicius_Santos_Medrado.pdf',og='og-cover-20261220.png',
 title='Vinicius Medrado — Data & Automation Engineer',desc='Vinicius Medrado, Data & Automation Engineer. Automações em Python, pipelines de dados e integrações entre sistemas. 6 anos no ecossistema GM Brasil e Stellantis.',
 nav=['projetos','experiência','currículo','contato'],lb='Olá, eu sou o Vinicius,<br/>Data &amp; Automation Engineer',
 typed='Desenvolvo automações em Python, pipelines de dados e integrações entre sistemas. Seis anos no ecossistema GM Brasil e Stellantis.',
 pills=['Ver projetos','Abrir currículo','Falar comigo'],h=['projetos','resultados','experiência','stack','contato'],badge=['NAME','FOCUS','STACK','BASE'],
 res=[('97','%','menos tempo no relatório diário de NPS, de 13 minutos para 20 segundos'),('81','%','menos tempo na validação de processos, de 3 minutos para 34 segundos'),('978','','testes automatizados na plataforma interna em Python'),('1','+ mi','de cadastros consultados em segundos, no lugar de uma base Excel')],
 edu=[('Tecnólogo em Ciência de Dados','Cruzeiro do Sul (EAD) · 2025 a 2027, em andamento'),('Bacharelado em Administração','FMU (EAD) · 2023 a 2027, previsão'),('Técnico em Administração','Senac Santo André · 2018 a 2020')],
 stack=['Automação e integrações','Backend, full stack e bancos','Dados','Machine Learning'],tv='validação temporal',
 prev='anterior',next='próximo',view='ver projeto →',kinds=['projeto próprio','na empresa'],note='Diagrama do fluxo · telas internas não são exibidas',copied='copiado!',
 mail='Enviar e-mail',cv2='CV EN',cv2f='Vinicius_Santos_Medrado_EN.pdf',foot='© 2026 Vinicius Santos Medrado · Data & Automation Engineer · Santo André, SP',exp='/home/claude/exp.html'),
'en':dict(file='index-en.html',hl='en',pdf='Vinicius_Santos_Medrado_EN.pdf',og='og-cover-en-20261220.png',
 title='Vinicius Medrado — Data & Automation Engineer',desc='Vinicius Medrado, Data & Automation Engineer. Python automations, data pipelines and system integrations. 6 years in the GM Brazil and Stellantis ecosystem.',
 nav=['projects','experience','resume','contact'],lb='Hi, I’m Vinicius,<br/>Data &amp; Automation Engineer',
 typed='I build Python automations, data pipelines and system integrations. Six years in the GM Brazil and Stellantis ecosystem.',
 pills=['See projects','Open resume','Talk to me'],h=['projects','results','experience','stack','contact'],badge=['NAME','FOCUS','STACK','BASE'],
 res=[('97','%','less time on the daily NPS report, from 13 minutes to 20 seconds'),('81','%','less time validating processes, from 3 minutes to 34 seconds'),('978','','automated tests on the internal Python platform'),('1','+ M','customer records searched in seconds, replacing an Excel base')],
 edu=[('Associate degree in Data Science','Cruzeiro do Sul (online) · 2025 to 2027, in progress'),('Bachelor’s in Business Administration','FMU (online) · 2023 to 2027, expected'),('Technical degree in Administration','Senac Santo André · 2018 to 2020')],
 stack=['Automation and integrations','Backend, full stack and databases','Data','Machine Learning'],tv='temporal validation',
 prev='previous',next='next',view='view project →',kinds=['personal project','at work'],note='Flow diagram · internal screens are not shown',copied='copied!',
 mail='Send e-mail',cv2='CV PT',cv2f='Vinicius_Santos_Medrado.pdf',foot='© 2026 Vinicius Santos Medrado · Data & Automation Engineer · Santo André, Brazil',exp='/home/claude/exp_en.html'),
'es':dict(file='index-es.html',hl='es',pdf='Vinicius_Santos_Medrado_ES.pdf',og='og-cover-es-20261220.png',
 title='Vinicius Medrado — Data & Automation Engineer',desc='Vinicius Medrado, Data & Automation Engineer. Automatizaciones en Python, pipelines de datos e integraciones entre sistemas. 6 años en el ecosistema de GM Brasil y Stellantis.',
 nav=['proyectos','experiencia','currículum','contacto'],lb='Hola, soy Vinicius,<br/>Data &amp; Automation Engineer',
 typed='Desarrollo automatizaciones en Python, pipelines de datos e integraciones entre sistemas. Seis años en el ecosistema de GM Brasil y Stellantis.',
 pills=['Ver proyectos','Abrir currículum','Hablemos'],h=['proyectos','resultados','experiencia','stack','contacto'],badge=['NOMBRE','ENFOQUE','STACK','BASE'],
 res=[('97','%','menos tiempo en el reporte diario de NPS, de 13 minutos a 20 segundos'),('81','%','menos tiempo en la validación de procesos, de 3 minutos a 34 segundos'),('978','','pruebas automatizadas en la plataforma interna en Python'),('1','+ M','de registros de clientes consultados en segundos, en lugar de una base Excel')],
 edu=[('Tecnólogo en Ciencia de Datos','Cruzeiro do Sul (a distancia) · 2025 a 2027, en curso'),('Licenciatura en Administración','FMU (a distancia) · 2023 a 2027, previsto'),('Técnico en Administración','Senac Santo André · 2018 a 2020')],
 stack=['Automatización e integraciones','Backend, full stack y bases de datos','Datos','Machine Learning'],tv='validación temporal',
 prev='anterior',next='siguiente',view='ver proyecto →',kinds=['proyecto propio','en la empresa'],note='Diagrama del flujo · no se muestran pantallas internas',copied='¡copiado!',
 mail='Enviar correo',cv2='CV PT',cv2f='Vinicius_Santos_Medrado.pdf',foot='© 2026 Vinicius Santos Medrado · Data & Automation Engineer · Santo André, Brasil',exp='/home/claude/exp_es.html'),
}
STACK=['Python, Selenium, Playwright, Power Automate, VBA, APIs REST, Webhooks, OCR/IDP','FastAPI, Flask, PostgreSQL, SQLite, SQL Server, Docker, Git, React, SvelteKit, TypeScript, JavaScript','SQL, Snowflake, ETL, Airflow, Pandas, Power BI, DAX, Power Query','Scikit-learn, XGBoost, LightGBM, feature engineering, @TV']
import json as _j
SI=_j.load(open('icons.json'))
G='fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'
CUS={'db':'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
'etl':'<path d="M4 7h13l-3-3M20 17H7l3 3"/>','ocr':'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9h8M8 12h8M8 15h5"/>',
'api':'<path d="M8 4c-2 0-3 1-3 3v2c0 1.500-1 3-2 3 1 0 2 1.500 2 3v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1.500 1 3 2 3-1 0-2 1.500-2 3v2c0 2-1 3-3 3"/>',
'webhook':'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
'flow':'<rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M9 6.500h4a2 2 0 0 1 2 2V15"/>',
'bars':'<rect x="4" y="12" width="4" height="8" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><rect x="16" y="9" width="4" height="11" rx="1"/>',
'sigma':'<path d="M18 5H7l6 7-6 7h11"/>','table':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
'sliders':'<path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M8 15v4"/>','check':'<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.800 2.800L16 9.500"/>',
'play':'<circle cx="12" cy="12" r="9"/><path d="M10 8.500l5 3.500-5 3.500z"/>','bolt':'<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>','leaf':'<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14zM5 19l7-7"/>',
'vba':'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8l8 8M16 8l-8 8"/>','mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
'file':'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>','linkedin':'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8.200" r="1"/><path d="M8 11v5M12 16v-5M12 13a2.500 2.500 0 0 1 5 0v3"/>'}
NM={'Python':'python','Selenium':'selenium','Playwright':'play','Power Automate':'flow','VBA':'vba','APIs REST':'api','Webhooks':'webhook','OCR/IDP':'ocr','FastAPI':'fastapi','Flask':'flask','PostgreSQL':'postgresql','SQLite':'sqlite','SQL Server':'db','Docker':'docker','Git':'git','React':'react','SvelteKit':'svelte','TypeScript':'typescript','JavaScript':'javascript','SQL':'db','Snowflake':'snowflake','ETL':'etl','Airflow':'airflow','Pandas':'pandas','Power BI':'bars','DAX':'sigma','Power Query':'table','Scikit-learn':'sklearn','XGBoost':'bolt','LightGBM':'leaf','feature engineering':'sliders','@TV':'check'}
def sprite():
    s=''
    for k,v in SI.items(): s+='<symbol id="i-%s" viewBox="0 0 24 24"><path d="%s" fill="currentColor"/></symbol>'%(k,v['p'])
    for k,v in CUS.items(): s+='<symbol id="i-%s" viewBox="0 0 24 24"><g %s>%s</g></symbol>'%(k,G,v)
    return '<svg width="0" height="0" style="position:absolute" aria-hidden="true">%s</svg>'%s
def ic(k,style=''):
    st=(' style="--c:#%s"'%SI[k]['h']) if k in SI else ''
    return '<svg class="ic"%s aria-hidden="true"><use href="#i-%s"/></svg>'%(st,k)
ABOUT={
'pt':dict(h='sobre',p=['Trabalho há seis anos com os sistemas da GM Brasil e da Stellantis. Comecei em operações fiscais com SAP, passei por áreas financeiras e administrativas e fui migrando para automação, dados e desenvolvimento de sistemas internos.','Hoje desenvolvo em Python: automações, integrações por API, plataformas internas com testes automatizados e pipelines de dados. Nos projetos próprios construo sistemas completos, do backend à tela, com FastAPI, PostgreSQL, React e SvelteKit.','Estou cursando Ciência de Dados e Administração e estudando inglês e espanhol. Meu foco é engenharia de dados e automação: sistemas que outras pessoas usam todos os dias.'],f=['Santo André, SP','6 anos na GM Brasil e Stellantis','Estudando inglês e espanhol']),
'en':dict(h='about',p=['I have worked with GM Brazil and Stellantis systems for six years. I started in fiscal operations with SAP, moved through finance and administrative areas, and gradually shifted into automation, data and internal systems development.','Today I build in Python: automations, API integrations, internal platforms with automated tests and data pipelines. In my own projects I build complete systems, from backend to screen, with FastAPI, PostgreSQL, React and SvelteKit.','I am studying Data Science and Business Administration, and learning English and Spanish. My focus is data and automation engineering: systems that other people use every day.'],f=['Santo André, Brazil','6 years at GM Brazil and Stellantis','Studying English and Spanish']),
'es':dict(h='sobre mí',p=['Trabajo desde hace seis años con los sistemas de GM Brasil y Stellantis. Empecé en operaciones fiscales con SAP, pasé por áreas financieras y administrativas y fui migrando hacia la automatización, los datos y el desarrollo de sistemas internos.','Hoy desarrollo en Python: automatizaciones, integraciones por API, plataformas internas con pruebas automatizadas y pipelines de datos. En mis proyectos propios construyo sistemas completos, del backend a la pantalla, con FastAPI, PostgreSQL, React y SvelteKit.','Estudio Ciencia de Datos y Administración, y estoy aprendiendo inglés y español. Mi enfoque es la ingeniería de datos y la automatización: sistemas que otras personas usan todos los días.'],f=['Santo André, Brasil','6 años en GM Brasil y Stellantis','Estudiando inglés y español'])}
AUT={
'pt':('Autônomo','Automação e Desenvolvimento · Clientes independentes','Fev/2026 — Jun/2026',['Automações sob demanda para clientes independentes com Google Apps Script, VBA, Python e integração de sistemas.','Cadastro automatizado via API do Mercado Livre e extração de dados de PDF para Excel com OCR/Tesseract.']),
'en':('Freelance','Automation and Development · Independent clients','Feb/2026 — Jun/2026',['On-demand automations for independent clients with Google Apps Script, VBA, Python and system integration.','Automated listing registration through the Mercado Livre API and PDF-to-Excel data extraction with OCR/Tesseract.']),
'es':('Independiente','Automatización y Desarrollo · Clientes independientes','Feb/2026 — Jun/2026',['Automatizaciones a pedido para clientes independientes con Google Apps Script, VBA, Python e integración de sistemas.','Registro automatizado vía API de Mercado Libre y extracción de datos de PDF a Excel con OCR/Tesseract.'])}
EXTRA={
'pt':(['Portal desktop em Python (PySide6/QML) que reúne as rotinas recorrentes da equipe, usado por <b>16 pessoas</b> de várias áreas.','Automação da escalada mensal de concessionárias: cerca de <b>260 e-mails por mês</b>, de 6 marcas, com registro por item.'],['Sistema desktop em Python/PyQt6 para consulta e validação de <b>mais de 1 milhão</b> de cadastros, no lugar de uma base Excel lenta, com buscas em segundos.']),
'en':(['Python desktop portal (PySide6/QML) that brings the team’s recurring routines together, used by <b>16 people</b> across areas.','Monthly dealer-escalation automation: about <b>260 e-mails a month</b>, across 6 brands, with per-item logging.'],['Python/PyQt6 desktop system to search and validate <b>over 1 million</b> customer records, replacing a slow Excel base, with searches in seconds.']),
'es':(['Portal de escritorio en Python (PySide6/QML) que reúne las rutinas recurrentes del equipo, usado por <b>16 personas</b> de varias áreas.','Automatización del escalamiento mensual a concesionarias: unos <b>260 correos al mes</b>, de 6 marcas, con registro por ítem.'],['Sistema de escritorio en Python/PyQt6 para consulta y validación de <b>más de 1 millón</b> de registros de clientes, en lugar de una base Excel lenta, con búsquedas en segundos.'])}
def fix_exp(exp,lg):
    parts=exp.split('<article class="log-entry')
    head,ents=parts[0],parts[1:]
    m_extra,c_extra=EXTRA[lg]
    ents[0]=ents[0].replace('</ul>',''.join('<li>%s</li>'%x for x in m_extra)+'</ul>',1)
    ents[1]=ents[1].replace('</ul>',''.join('<li>%s</li>'%x for x in c_extra)+'</ul>',1)
    t,s,tm,bl=AUT[lg]
    aut='<article class="log-entry">\n<div class="log-line">00</div>\n<div class="log-logo mono2">VM</div>\n<div class="log-content">\n<div class="log-title"><strong>%s</strong><span>%s</span><time>%s</time></div>\n<ul>%s</ul>\n</div>\n</article>\n\n'%(t,s,tm,''.join('<li>%s</li>'%x for x in bl))
    out=head+'<article class="log-entry'+ents[0]+aut+''.join('<article class="log-entry'+e for e in ents[1:])
    n=[0]
    def rn(m): n[0]+=1; return '<div class="log-line">%02d</div>'%n[0]
    out=re.sub(r'<div class="log-line">\d\d</div>',rn,out)
    return out.replace('<img ','<img loading="lazy" decoding="async" ')
MQ=['Python','SQL','ETL','APIs REST','FastAPI','Airflow','Docker','Playwright','Selenium','PostgreSQL','SvelteKit','Machine Learning']
def build(lg):
    t=L[lg];cs=for_lang(lg)
    for c in cs: c['kd']=t['kinds'][c['kind']]
    data=H.escape(json.dumps(cs,ensure_ascii=False),quote=True)
    sk=''.join('<div class="sk rv"><h3>%s</h3><div>%s</div></div>'%(n,''.join('<span class="pill" style="--i:%d">%s%s</span>'%(k,ic(NM[x.strip()]),x.strip().replace('@TV',t['tv'])) for k,x in enumerate(s.split(',')))) for n,s in zip(t['stack'],STACK))
    r=''.join('<div><b data-n="%s" %s>0</b><span>%s</span></div>'%(n,('data-s="%s"'%suf if suf and not suf.startswith('+') else ('data-p="+" data-s="%s"'%suf[1:].replace(' ',' ') if suf else '')),txt) for n,suf,txt in t['res'])
    exp=fix_exp(open(t['exp'],encoding='utf-8').read().rstrip(),lg)
    ab=ABOUT[lg]
    mq=''.join('<span>%s</span><em>/</em>'%w for w in MQ)
    edu=''.join('<div><b>%s</b>%s</div>'%e for e in t['edu'])
    alts=''.join('<link href="https://vinmedrado.com/%s" hreflang="%s" rel="alternate"/>'%(L[k]['file'] if k!='pt' else '',k) for k in L)
    lang=''.join('<a href="%s"%s%s>%s</a>'%(L[k]['file'],' class="on" aria-current="page"' if k==lg else '',' lang="%s"'%k if k!=lg else '',k.upper()) for k in L)
    b=t['badge']
    return f'''<!DOCTYPE html>
<html lang="{t['hl']}">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1, viewport-fit=cover" name="viewport"/>
<meta content="#0b2f20" name="theme-color"/>
{CSP}
<meta content="{H.escape(t['desc'])}" name="description"/>
<meta content="website" property="og:type"/><meta content="{t['hl'].replace('-','_')}" property="og:locale"/><meta content="{H.escape(t['title'])}" property="og:title"/><meta content="{H.escape(t['desc'])}" property="og:description"/>
<meta content="https://vinmedrado.com/{t['file'] if lg!='pt' else ''}" property="og:url"/><meta content="https://vinmedrado.com/images/{t['og']}" property="og:image"/><meta content="1200" property="og:image:width"/><meta content="630" property="og:image:height"/><meta content="summary_large_image" name="twitter:card"/>
<title>{H.escape(t['title'])}</title>
{alts}
<link href="icon-32.png" rel="icon" sizes="32x32" type="image/png"/><link href="icon-192.png" rel="icon" sizes="192x192" type="image/png"/><link href="apple-touch-icon.png" rel="apple-touch-icon"/><link href="manifest.json" rel="manifest"/>
<link as="font" crossorigin="" href="fonts/inter-tight.woff2" rel="preload" type="font/woff2"/><link as="font" crossorigin="" href="fonts/anton.woff2" rel="preload" type="font/woff2"/>
<link href="v3.css?v=2" rel="stylesheet"/>
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Person","name":"Vinicius Santos Medrado","jobTitle":"Data & Automation Engineer","url":"https://vinmedrado.com/","image":"https://vinmedrado.com/images/vinicius-avatar.webp","sameAs":["https://linkedin.com/in/viniciusmedrado","https://github.com/vinmedrado"],"address":{{"@type":"PostalAddress","addressLocality":"Santo André","addressCountry":"BR"}},"knowsAbout":["Python","SQL","ETL","FastAPI","PostgreSQL","Airflow","Automation","Data Engineering"]}}</script>\n<noscript><style>.pre{{opacity:1}}.rv,.rh{{opacity:1;transform:none}}.lb{{filter:none}}</style></noscript>
</head>
<body data-copied="{t['copied']}" data-note="{H.escape(t['note'])}" data-view="{H.escape(t['view'])}">
{sprite()}<div id="pg"></div><div id="cur" aria-hidden="true"><span></span></div>
<nav class="nav" aria-label="Menu"><a class="mono pre" href="#inicio" aria-label="Início">VM</a><div class="gl pre"><a href="#projetos">{t['nav'][0]}</a><a href="#experiencia">{t['nav'][1]}</a><a href="#stack">stack</a><a href="#contato">{t['nav'][3]}</a></div><div class="rt"><a class="cvb pre" href="{t['pdf']}" target="_blank" rel="noopener">{ic('file')}{t['nav'][2]}</a><button class="bg pre" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button></div></nav>
<div id="menu" aria-hidden="true"><a href="#projetos">{t['nav'][0]}</a><a href="#experiencia">{t['nav'][1]}</a><a href="#stack">stack</a><a href="#contato">{t['nav'][3]}</a><a href="{t['pdf']}" target="_blank" rel="noopener">{t['nav'][2]}</a><span class="lang">{lang}</span></div>
<header class="hero" id="inicio">
<h1 class="sr">Vinicius Medrado</h1>
<div class="wm pre" aria-hidden="true">MEDRADO</div>
<div class="sc pre" aria-hidden="true">data &amp; automation</div>
<div class="txt pre"><div class="lb">{t['lb']}</div>
<p class="ty" id="ty" data-t="{H.escape(t['typed'])}"></p>
<div class="pills"><a class="pill" href="#projetos">{t['pills'][0]}</a><a class="pill" href="{t['pdf']}" target="_blank" rel="noopener">{t['pills'][1]}</a><a class="pill" href="mailto:{EMAIL}">{t['pills'][2]}</a><a class="pill o cp" href="#"><span><u>{EMAIL}</u></span>{ICON}</a></div></div>
<div class="fan pre" aria-hidden="true"><img class="p3" src="images/fan-applymize.webp" alt=""/><img class="p2" src="images/fan-marketplace.webp" alt=""/><img class="p1" src="images/fan-vinance.webp" fetchpriority="high" alt=""/></div>
<div class="badge pre" aria-hidden="true"><div class="lan"><i><b>STELLANTIS ● MSX ● STELLANTIS ● MSX ● STELLANTIS ● MSX</b></i><i><b>MSX ● STELLANTIS ● MSX ● STELLANTIS ● MSX ● STELLANTIS</b></i></div>
<svg class="hw" viewBox="0 0 40 74"><defs><linearGradient id="mt" x1="0" x2="1"><stop offset="0" stop-color="#7d8886"/><stop offset=".45" stop-color="#f4f7f6"/><stop offset="1" stop-color="#8a9593"/></linearGradient></defs><rect x="8" y="0" width="24" height="13" rx="3" fill="url(#mt)"/><rect x="17" y="12" width="6" height="8" fill="url(#mt)"/><circle cx="20" cy="26" r="6.500" fill="none" stroke="url(#mt)" stroke-width="3"/><rect x="12" y="32" width="16" height="34" rx="8" fill="none" stroke="url(#mt)" stroke-width="3.200"/></svg>
<div class="idc"><div class="hd"><b>ENGINEER<br/>CARD</b></div><i class="slot"></i><i class="holo"></i><img class="ph" src="images/vinicius-avatar.webp" alt=""/><div class="nm">VINICIUS<br/>MEDRADO</div><div class="rl">DATA &amp; AUTOMATION ENGINEER</div><div class="ir"><span>{b[1]}</span><b>PYTHON / SQL</b></div><div class="ir"><span>{b[3]}</span><b>SANTO ANDRÉ, SP</b></div><div class="bc"></div></div></div>
</header>
<main>
<div class="mq" aria-hidden="true"><div>{mq}{mq}</div></div>
<section class="sec" id="projetos" data-cases="{data}"><div class="w"><h2 class="big">{t['h'][0]}</h2>
<div class="stg"><div class="desc" id="desc"><div class="kd"></div><div class="k"></div><p aria-live="polite"></p><ul class="hl"></ul><a target="_blank" rel="noopener"></a><div class="n"></div></div>
<div class="view"><div class="bar"><i></i><i></i><i></i></div><div class="shot"></div></div>
<div class="tk" id="tk"><i></i><h3></h3><div class="rw"></div></div>
<div class="ctl"><button class="cb pv" type="button" aria-label="{t['prev']}"><span><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></span>{t['prev']}</button><button class="cb nx" type="button" aria-label="{t['next']}"><span><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>{t['next']}</button></div></div></div></section>
<section class="sec mint" id="resultados"><div class="w"><h2 class="big">{t['h'][1]}</h2><div class="res rv">{r}</div></div></section>
<section class="sec g8" id="sobre"><div class="w"><h2 class="big">{ab['h']}</h2><div class="about"><div class="abt rv">{''.join('<p>%s</p>'%x for x in ab['p'])}</div><aside class="abc rv"><img src="images/vinicius-avatar.webp" alt="" loading="lazy" decoding="async"/><ul>{''.join('<li>%s</li>'%x for x in ab['f'])}</ul></aside></div></div></section>
<section class="sec" id="experiencia"><div class="w"><h2 class="big">{t['h'][2]}</h2>
{exp}
<div class="edu rv">{edu}</div></div></section>
<section class="sec g8" id="stack"><div class="w"><h2 class="big">{t['h'][3]}</h2>{sk}</div></section>
<section class="sec mint ct" id="contato"><div class="w"><h2 class="big">{t['h'][4]}</h2>
<div class="pills rv"><a class="pill o cp" href="#"><span><u>{EMAIL}</u></span>{ICON}</a><a class="pill" href="mailto:{EMAIL}">{ic('mail')}{t['mail']}</a><a class="pill" href="https://linkedin.com/in/viniciusmedrado" target="_blank" rel="noopener">{ic('linkedin')}LinkedIn</a><a class="pill" href="https://github.com/vinmedrado" target="_blank" rel="noopener">{ic('github')}GitHub</a><a class="pill" href="{t['pdf']}" target="_blank" rel="noopener">{ic('file')}{t['nav'][2]}</a><a class="pill" href="{t['cv2f']}" target="_blank" rel="noopener">{ic('file')}{t['cv2']}</a></div></div></section>
</main>
<footer><div class="w"><span>{H.escape(t['foot'])}</span><span class="lang">{lang}</span></div></footer>
<script src="v3.js?v=2"></script>
</body>
</html>'''
for lg in L: open(L[lg]['file'],'w',encoding='utf-8').write(build(lg))
print('ok')
