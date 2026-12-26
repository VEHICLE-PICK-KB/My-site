# MSAN portfolio — v1.0

From code to engine bay. Valmis staattinen HTML/CSS/JavaScript-sivusto, jossa ovat nykyiset tekstit, projektinäkymät, kuvat ja animaatiot. Harmaa teema, vihreät statusvalot ja vihreä otsikoiden välähdys.

## Julkaisu GitHub Pagesissa

1. Luo GitHubiin esimerkiksi julkinen `portfolio`-repo. Julkaistavan sivuston tiedostot tulevat tällöin julkisiksi.
2. Pura ZIP. Vie **msan-portfolio-v1.0-kansion sisältö** repon juureen: `dist`, `scripts`, `.github` ja tämä README. Varmista, että myös piilotettu `.github`-kansio siirtyy. Älä vie ylimääräistä msan-portfolio-v1.0-kansiotasoa.
3. Commitoi ja pushaa tiedostot `main`-haaraan.
4. Avaa repossa **Settings → Pages → Build and deployment → Source → GitHub Actions**.
5. Avaa **Actions → Deploy portfolio to GitHub Pages → Run workflow → main**. Kun ajo onnistuu, julkaistun sivuston osoite näkyy ajossa ja Pages-asetuksissa. Jatkossa jokainen push main-haaraan päivittää sivuston automaattisesti.

Jos käyttäjänimi on VEHICLE-PICK-KB ja repon nimi portfolio, osoite on `https://vehicle-pick-kb.github.io/portfolio/`. Jos luot repon nimellä `VEHICLE-PICK-KB.github.io`, osoite on `https://vehicle-pick-kb.github.io/`. Nämä ovat osoitemalleja; paketin luominen ei ole luonut repoa tai julkaissut sivustoa GitHubiin.

Jos käytät muuta oletushaaraa kuin main, muuta workflow-tiedoston branches-arvo vastaavasti. GitHubin omat Pages-Actions hoitavat julkaisun; omia tokeneita tai ChatGPT-tunnuksia ei tarvita.

Ohjeet: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Paikallinen katselu

Aja paketin juuresta:

```sh
python -m http.server 8000 --directory dist
```

Avaa http://localhost:8000. Windowsissa voit käyttää `py`-komentoa `python`-komennon sijasta. npm-asennusta tai build-komentoa ei tarvita.

## Muokkaaminen

- `dist/content.js`: esittelytekstit, projektikuvaukset, kiinnostuksen kohteet ja projektien linkit.
- `dist/app.js`: projektipallot, asettelu, navigointi ja terminaalianimaatio.
- `dist/project-view.js`: projektinäkymien ja kuvagallerian toiminta.
- `dist/style.css` ja `dist/base.css`: värit, fontit, animaatiot ja responsiivinen asettelu.
- `dist/index.html`: sivun rakenne, metatiedot, footer ja kiinteät tekstit.
- `dist/assets`: sivuston kuvat ja kaaviot.

Workflow päivittää CSS- ja JavaScript-tiedostojen välimuistitunnisteet automaattisesti. Paikallisesti voit tehdä saman komennolla `python scripts/refresh-assets.py`.

Kaikki sivuston sisäiset tiedostopolut ovat suhteellisia, joten julkaisu toimii myös repon alihakemistossa. Omaan domainiin vaihtaminen onnistuu myöhemmin GitHub Pagesin asetuksista; tämä paketti ei sisällä CNAME-tiedostoa.

## Linkit ja sisältö

GitHub-profiili: https://github.com/VEHICLE-PICK-KB

Speeduino ML -linkit ovat ML-projektissa. BMW-projektissa ei ole GitHub-linkkiä. FCC- ja GT-projektien repot on kuvattu yksityisiksi: niiden linkit edellyttävät käyttöoikeutta. Portfolion julkaiseminen ei muuta muiden repoidesi näkyvyyttä. Linkkien ulkoista saatavuutta ei ole tässä viennissä vahvistettu.

Paketin mukana ovat sivuston nykyiset kuva-assetit, mukaan lukien kolme BMW-kuvaa. Sisältö ja kuvat eivät saa tällä viennillä uutta lisenssiä.

## Version alkuperä

Vienti nykyisestä hyväksytystä versiosta 26.12.2026.
Lähdecommit: a0203e7eab6c23458bb58cb4f61dafb966218105.
Mukana ei ole Git-historiaa, ChatGPT Sites -asetuksia tai kirjautumistietoja.
