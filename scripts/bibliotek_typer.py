"""Ingredienstyper til opskriftsbiblioteket: hvordan en type (fx 'hakket_okse') findes i en tilbudsavis.

TYPER[type] = (regex der SKAL matche den første vare i tilbuddets navn, regex der IKKE må matche).
Matchet sker på små bogstaver og kun på den første vare i et tilbud med flere ("X eller Y" / "X, Y").
Udeladte/uønskede varer (laktosefri, smørbart, færdigvarer) sorteres desuden fra af FORARBEJDET i byg_retter.py.
"""

import re

AE = r'(?<![a-zæøå])æg(?![a-zæøå])|skrabeæg|frilandsæg'

TYPER = {
    # Kød og fisk
    'hakket_okse':   (r'hakket.{0,20}okse|okse.{0,8}hakket|hakket oksekød', r'kalv|gris|kylling|burger|bøf|boost'),
    'hakket_gris':   (r'hakket.{0,20}gris|gris.{0,8}hakket|hakket grisekød|hakket gris', r'okse|kylling'),
    'hakket_kylling': (r'hakket.{0,20}kylling|kyllingekød|hakket kylling', r'okse|gris'),
    'kyllingebryst': (r'kyllingebryst|kyllingeinderfilet|kyllingefilet|kyllingestrimler|kylling i tern|(?<![a-zæøå])brystfilet', r'pålæg|ande|sandwich|spyd|kalkun|hel kylling|kebab|schnitzel|fasan'),
    'kyllingelaar':  (r'kyllingelår|kyllingeoverlår|kyllingeunderlår|overlår|underlår|lårfilet|kyllingeover', r'pålæg|kalkun'),
    'hel_kylling':   (r'hel .{0,12}kylling|hel kylling|frilandskylling|frilands kylling|rose.{0,8}kylling', r'pålæg|kebab|strimler|tern|brystfilet|filet|topping|hakket'),
    'bacon':         (r'bacon', r'kalkun|chips|pølser|postej|pålæg|hapser|salami|smørepålæg|hakkebøf|spareribs|pulled|kalvesticks'),
    'svinekoteletter': (r'kotelet|nakkekotelet|kamkotelet', r'bbq|marineret|gyros|grill|hvidløg|paprika|krydder'),
    'flaesk':        (r'flæsk i skiver|stegeflæsk|^flæsk', r'ben|steg\b|sandwich|burger|wrap'),
    'flaeskesteg':   (r'flæskesteg|ribbensteg', r'tilbehør|flæskestegs-|sauce|menu|røget|sandwich|burger|wrap'),
    'moerbrad':      (r'mørbrad', r'kalv|lam|okse|(?<![a-zæøå])tun|gyros|marineret|røget|spege'),
    'medister':      (r'medister', r'røget'),
    'polser':        (r'grillpølser|pølser', r'brunch|kylling|bacon|røget|salami|chorizo|spege|vin'),
    'spareribs':     (r'spareribs|(?<![a-zæøå])ribs(?![a-zæøå])', r'gelé|gele|ribsgel|inspireret|marineret'),
    'oksebof':       (r'entrecote|ribeye|striploin|tykkam|flap meat|flanksteak|højreb|rumpsteak|tyndstegsfilet|oksefilet|steak|tykstegsbøf|tykstegbøf|culotte|inderlår|roastbeef|bøffer af okse', r'hakket|burger|gullasch|kalv|skinke|kartofler|med kartof|(?<![a-zæøå])lam|lamme|kylling|(?<![a-zæøå])gris|svin|(?<![a-zæøå])tun|rejer|gambas|laks|fisk|torsk'),
    'okse_tern':     (r'gullasch|okse i tern|oksekød i tern|okseklump|bankekød|stroganoff|oksekæber|oksecuvette|cuvette af okse', r''),
    'laks':          (r'laks', r'galakse|røget|gravad|snitter|pålæg|vildlaks|varm|kold|ketalaks|rogn|fiskefrikadel|frikadel|topping|makrel|indbagt'),
    'hvid_fisk': (r'torsk|\bsej\b|mørksej|rødspætte|fiskefilet|alaska', r'paner|frikadelle|ovnklar|indbagt|rahbek|amanda|makrel|røget|sæby|glyngøre|dåse|tomat'),
    'rejer':         (r'rejer', r'paner|rahbek|indbagt'),
    'tun':           (r'\btun\b', r''),
    'chorizo':       (r'chorizo', r''),
    # Nye typer (bibliotek_5): varer, der ofte er på tilbud, men som biblioteket manglede opskrifter til
    'and':           (r'andebryst|berberi|pekingand|peking and|frilandsand|fritgående and|canette|(?<![a-zæøå])and$', r'^hel and|menu|pålæg|paté|pate|sandwich|leverpostej|sauce|chips|spyd|confit|bistronne|dyb-frost'),
    'andelaar':      (r'andelår', r'pålæg|menu|sauce'),
    'osso_buco':     (r'osso buco', r''),
    'kalvegryde':    (r'kalvegrydesteg|grydesteg.{0,20}kalv|kalv.{0,20}grydesteg|kalvekød i tern|kalv.{0,12}tern|kalveskank|kalvekølle|kalvebov|kalvecuvette', r'hakket|pålæg|leverpostej|osso'),
    'kalvekotelet':  (r'kalvekotelet|kalveculotte|kalvefilet|kalvemørbrad|kalveentrecote|koteletter af dansk kalv|koteletter af kalv', r'paneret|wiener|pålæg'),
    'roastbeef':     (r'roastbeef|tykstegsmedaljon|tykstegsfilet|filet af okse', r'pålæg|sandwich|salat|skiver|pålægs|platte|plade'),
    'nakkefilet':    (r'nakkefilet|nakkesteg|svinenakke|nakkekam|svinemedaljon', r'pålæg|gyros|marineret'),
    'roeget_laks':   (r'røget laks|gravad laks|varmrøget laks|koldrøget laks|røget.{0,12}laks|gravad.{0,8}laks|laks i skiver|sockeye', r'pålæg|salat|rogn|pålægs|pate|paté|smelte'),
    'kalkun':        (r'kalkunbryst|kalkunfilet|kalkunbrystfilet|hakket kalkun|kalkunkød|kalkunhakkebøf|kalkunsteak', r'pålæg|pålægs|pølse|bacon|spege|skiver'),
    'kyllingespyd':  (r'kyllingespyd|tandoori', r'pålæg|ande|pølse'),
    'fasan':         (r'fasan|vildand', r'pålæg|pate|paté'),
    'krondyr':       (r'krondyr|hjort|vildsvin|vildt', r'pålæg|pate|paté'),
    'lam':           (r'lammekølle|lammeculotte|lammekotelet|lammefars|lammekød|lammeskank|lammelår|lammesteg|lammebov', r'pålæg|fjord|kartof'),
    'soede_kartofler': (r'søde kartofler|sød kartoffel|søde kartoffel', r'chips|pommes|frost|fries|bagte|fyldte'),
    'camembert':     (r'camembert|(?<![a-zæøå])brie(?![a-zæøå])', r'pålæg|smelte|chips|salat'),
    # Grønt og frugt
    'kartofler':     (r'kartofler', r'flødekartofler|brunede|glas|chips|franske|gratin|pommes|duchesse|søde|frost|nemme|bagte|bøffer|tyksteg|oksetyksteg'),
    'loeg': (r'(?<![a-zæøå])løg(?![a-zæøå])', r'forårs|rød|syltede|pølse'),
    'gulerod':       (r'gulerødder', r''),
    'porre':         (r'porre', r''),
    'hvidkaal':      (r'hvidkål', r''),
    'rodkaal':       (r'rødkål', r'surv|salat'),
    'spidskaal':     (r'spidskål', r''),
    'broccoli': (r'broccoli', r'frost|ris\b|freshona|blomkål'),
    'blomkaal':      (r'blomkål', r'ris'),
    'spinat':        (r'spinat', r'frost'),
    'squash': (r'(?<![a-zæøå])squash(?![a-zæøå])', r'tuborg|cola|sodavand|brus|fanta|vand'),
    'graeskar':      (r'græskar|hokkaido', r'brød|kærne|kage|chips|suppe'),
    'champignon':    (r'champignon|portobello|svampe', r'tørret|rengøring|clean|ajax|skure|klude|universal|paté|pate|postej'),
    'tomater': (r'(?<![a-zæøå])(cherry|daddel|cocktail|mørke daddel)?tomat(er)?(?![a-zæøå])', r'hakkede|puré|ketchup|dåse|flåede|soltørret|sauce|vinaigrette|dressing|kryd|pasta|suppe|makrel|sæby|filet|fisk|tun\b|ramsløg|skinkeculotte|frilandsgris'),
    'peberfrugt':    (r'peberfrugt|rød peber|spidspeber', r'chili|sauce'),
    'agurk':         (r'agurk', r'syltede|salat|sauce'),
    'avocado':       (r'avocado', r''),
    'citron': (r'(?<![a-zæøå])(citron|lime)(?![a-zæøå])', r'fromage|mousse|pølse|kylling|oetker|saft|sodavand|vand|brus|gin|vin|måne|kage|cake|vafler|digestive|kiks|biscuit|chokolade|slik'),
    'aeble': (r'(?<![a-zæøå])æble', r'most|juice|kompot|sauce|granat|nektar'),
    'pastinak':      (r'pastinak', r''),
    'selleri':       (r'selleri', r''),
    # Konserves og kolonial
    'hakkede_tomater': (r'hakkede tomater|flåede tomater', r''),
    'tomatpure':     (r'tomatpuré', r''),
    'kokosmaelk':    (r'kokosmælk', r''),
    'kikaerter':     (r'kikærter', r''),
    'kidneyboenner': (r'kidneybønner|(?<![a-zæøå])bønner(?![a-zæøå])', r'grønne|stang|baconsvøb|kaffe|lavazza|helbønner|hele bønner|kapsler'),
    'pasta': (r'(?<![a-zæøå])pasta(?![a-zæøå])|spaghetti|penne|fettuccine|makaroni|tagliatelle|fusilli', r'fyldt|brema|sauce|salat|tand|pastel|suppe|rana|tortell|ravioli'),
    'ris': (r'(?<![a-zæøå])ris(?![a-zæøå])|jasminris|basmati', r'kogepose|ben.s|papir|ritz|lasagne|risret|carbonara|grød|risalamande|karry'),
    'nudler':        (r'nudler|udon|ramen', r'kopnudler|instant|buldak|snacknudler|snack'),
    'wraps': (r'(?<![a-zæøå])wraps?(?![a-zæøå])|tortilla', r'mask|collagen|night|ansigt|hud|chips'),
    'pita':          (r'pita', r''),
    'baguette':      (r'baguette|ciabatta|(?<![a-zæøå])flute|hvedebrød|landbrød|franskbrød', r'rugbrød|knæk|brioche|burger|hotdog|toast|wienerbrød|boller|pizza|croissant|pulled|duck|sandwich|(?<![a-zæøå])med(?![a-zæøå])'),
    'burgerboller':  (r'burgerboller|hotdogbrød|brioche|(?<![a-zæøå])burger', r'bøf|boost|hamburger|ravensburger|puslespil|ostehaps|smelteost|toast ost'),
    'braed': (r'brød|rugbrød|baguette|levebrød|madbrød', r'knæk|ølands|brioche|fastfood|hotdog|burger|crackers|hamburger|julekage|honning|morgenbrød|fladbrød|wiener|flute|marcipan|anthon|bananbrød|peberkage'),
    'rugbroed':      (r'rugbrød|signatur', r'knæk|chips'),
    'peanutbutter':  (r'peanutbutter', r''),
    'oliven':        (r'oliven', r'olie'),
    # Mejeri
    'maelk': (r'(?<![a-zæøå])(let|sød|mini|skummet|kær|græs)?mælk(?![a-zæøå])', r'kondenser|lactofree|laktosefri|kokos|chokolade|kakao|drik|mælkeris|shake|havre|soja|mandel|skummer|opskum|frother|test|allergi|bar|is\b'),
    'piskeflode':    (r'piskefløde|fløde 36', r'lactofree|laktosefri'),
    'madlavningsflode': (r'madlavningsfløde|madlavning.{0,6}fløde|madlavningsfl', r''),
    'creme_fraiche': (r'creme fraiche', r'lactofree|laktosefri'),
    'skyr':          (r'skyr', r'drik|shake|protein'),
    'yoghurt':       (r'yoghurt|græsk inspireret', r'drik|frugt|müsli|yoggi|lactofree|laktosefri|cheasy|protein|jordbær|blåbær|vanilje|smag|ymer'),
    'smor':          (r'\bsmør\b|smør$|^smør|lurpak', r'smørbar|lactofree|laktosefri|naturli|kærgården|peanut|margarine|flydende|becel|pålæg|smørrebrød|croissant'),
    'mozzarella': (r'mozzarella', r''),
    'revet_ost':     (r'revet|pizzatopping', r'laktosefri|gulerod|rodfrugt|kokos|ingefær|peberrod|æble|rødbede|selleri'),
    'feta':          (r'feta', r''),
    'halloumi':      (r'halloumi|grillost', r''),
    'floedeost':     (r'flødeost|philadelphia', r''),
    'parmesan':      (r'parmesan|grana padano', r''),
    'hytteost':      (r'hytteost', r''),
    'skiveost':      (r'skiveost|havarti|gouda|cheddar|emmentaler|danbo', r'revet|smelte'),
    'aeg':           (AE, r'påske|salat|kinder'),
}

# Biord: et ord, der i en tilbudstitel kun står som tilbehør efter "med", "m."/"m/", "i", "og" eller "+" ("PremiuM tournedos med bacon", "Medaljon i bacon", "Filet m/bacon"),
# eller som forled i "baconsvøb(t)", er ikke tilbuddets vare.
# Ingrediensen må ikke kobles til sådan et tilbud (Kvickly K50, 2026-12). Kun ord på listen kontrolleres; andre opfører sig som før.
BIORD_ORD = ('bacon',)
_FORBIND = r'(?:(?<![a-zæøå])(?:med|og|i)(?![a-zæøå])|(?<![a-zæøå])m[./]|\+)'


def er_biord(ord_, titel):
    """True, hvis ord_ i titlen KUN står efter et forbindelsesord (med/m./m//i/og/+), aldrig som første vare ("Bacon i skiver", "Tulip bacon" er ikke biord)."""
    tit = (titel or '').lower()
    tit = re.sub(r'(?<![a-zæøå])' + re.escape(ord_.lower()) + r'(?=svøb)', 'med ' + ord_.lower() + ' ', tit)  # "baconsvøb" = svøbt i bacon
    o = r'(?<![a-zæøå])' + re.escape(ord_.lower()) + r'(?![a-zæøå])'
    if not re.search(o, tit):
        return False
    return not any(re.search(o, del_) for del_ in re.split(_FORBIND + r'\s*', tit)[:1])
