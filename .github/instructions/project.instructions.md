---
applyTo: "**"
---

# coding guidelines

- clean code
- early returns
- no abstractions if it is not needed
- functional programming

# tools

- next.js
- vercel storage
- typescript
- must support web and mobile
- with serviceworker to it can be installed on mobile
- clean, simple and modern UI
- oauth

# project overview

this project should manage and organize money. it should be static. the user needs to provide the information, it will not be fetched from banks directly.
on the high level it should display the monthly salary and monthly expenses whereas dynamic expenses like food are estimated by the user. it should just give a rough overview on how much you earn and how much you spend on different things like food, entertainment, car, house and other stuff like that.

the main categories of expenses are housing, savings, food, fun and subscriptions.
everything should be viewed on a monthly basis. subscriptions can be entered as billed monthly or annually.

it should account for a partner. that means that for example for housing expenses you can also enter income that the partner provides. lets say housing costs 1400 euro and the partner provides 500 euro, housing for me only costs 900 euro. same should be possible with food.
salary can also be from multiple sources.

the app should be multi user. a user can register via oauth and access and view its data.

in a later stage also a gas tracker should be added where the user can enter the gas counter each month and it will calculate how much he spend this month based on fix tariff and cent per gas.

# current solution

currently i manage this information via a google sheet. this app should replace my sheet and make it mobile / web friendly so i can access and view it from anywhere. individual subscriptions like netflix, spotify, etc are tracked inside another app currently. the sum is inside "subscriptions". the fine grained subscription costs should now also be handled in just one app.

my current sheet:

```csv
,euro,,,,
miete,864,kaution,2590,,
betriebskosten,165,,,,
garagen,100,,,,
strom,70,,,,
gas,115,,,,
internet,49,,,,
mieterschutz,8,,,,
hausrat,11,,,,
gez,19,wohnung ges,1401,mein anteil,901
amelie,-500,zahlt immer am anfang des monats für den monat selbst,,,
subscriptions,140,,,,
,,fixkosten ges,1541,,
,,fixed space,1041,,
fixed überschlag,59,fixed auftrag,1100,,
mama rente,50,,,,
world,1100,,,,
acwi imi,300,(rente),,,
europe,250,,,,
IT,250,depot auftrag,1950,,
,,,,,
main,400,,,,
,,,,,
couple stuff,350,,,,
urlaub sparen,0,,,,
tagesgeld,200,,,,
,,control f,0,,
,,gehalt,4000,,
gesamt,4000,gesamt,4000,,
übrig,0,,,,
,,,,,
```
