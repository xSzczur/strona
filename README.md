# Jeden koszyk, trzy fast foody

Statyczna strona sprzedażowa w języku polskim. Nie wymaga budowania ani instalacji pakietów. Pliki, ikony i fonty są lokalne. Projekt zawiera wyłącznie okładkę, wybrane ilustracje i podglądy stron 3, 6 i 22.

## Podgląd

Z katalogu repozytorium uruchom `python3 -m http.server 4173 --directory public`. Otwórz w przeglądarce adres serwera na porcie 4173. Serwuj wyłącznie katalog `public`.

## Włączenie sprzedaży

1. W Naffy lub Easycart utwórz produkt cyfrowy, ustaw cenę w PLN, płatności i automatyczne udostępnienie pliku po płatności. Pełny PDF umieść wyłącznie po stronie platformy jako plik produktu z kontrolą dostępu. Nie umieszczaj go w Git ani na hostingu strony.
2. Podaj dane sprzedawcy i kontakt oraz udostępnij regulamin, politykę prywatności i informacje o prawach konsumenta w procesie zakupu. Sprawdź, czy po opłaceniu zamówienia klient automatycznie otrzymuje e-book na podany adres e-mail, zgodnie z FAQ.
3. W [public/oferta.js](public/oferta.js) wklej pełny adres HTTPS koszyka produktu w Naffy między cudzysłowy w `window.linkNaffy`. To publiczny plik. Nie wpisuj tam kluczy API ani adresu płatnego PDF.
4. Bez poprawnego adresu trzy przyciski prowadzą do oferty, a ostatni jest nieaktywny. Po zapisaniu linku i wdrożeniu strony wszystkie cztery prowadzą do koszyka. Przetestuj zakup i dostarczenie pliku. Sprawdź zgodność ceny w Naffy z ceną 29,90 zł w `public/index.html`.

## Netlify

Połącz repozytorium z Netlify i wybierz gałąź zawierającą projekt. Pozostaw puste pole komendy budowania. Plik `netlify.toml` definiuje katalog publikacji `public` oraz nagłówki bezpieczeństwa. Po zmianach konfiguracji wdróż stronę ponownie.

## Materiały

Okładka, zdjęcia dań i fragmenty publikacji pochodzą z przekazanego e-booka. Tło stołu i trzy ilustracje przygotowano za pomocą generatora obrazów. Licencje krojów DM Sans i Fraunces oraz ikon Lucide są dołączone w katalogach fontów i grafik.
