# Navodila za GitHub

```bash
git init
git add .
git commit -m "Postavitev projekta TaxiBlizu v0.1"
git branch -M main
git remote add origin https://github.com/<uporabnik>/TaxiBlizu.git
git push -u origin main
```

Vsak dan oba commitata svoje delo z jasnim sporočilom, npr.:
- `Dodan obrazec za naročilo z validacijo`
- `Zgodovina voženj: prikaz praznega seznama`

Ko je različica končana:

```bash
git tag -a v0.1 -m "Prva delujoča različica"
git push origin v0.1
```
