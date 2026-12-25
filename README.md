# Jeden koszyk, trzy fast foody

Statyczna strona sprzedażowa w języku polskim. Nie wymaga budowania ani instalacji pakietów. Pliki, ikony i fonty są lokalne. Projekt zawiera wyłącznie okładkę, wybrane ilustracje i podglądy stron 3, 6 i 22.

## Podgląd

Z katalogu repozytorium uruchom `python3 -m http.server 4173 --directory public`. Otwórz w przeglądarce adres serwera na porcie 4173. Serwuj wyłącznie katalog `public`.

## Włączenie sprzedaży

1. W Naffy lub Easycart utwórz produkt cyfrowy, ustaw cenę w PLN, płatności i automatyczne udostępnienie pliku po płatności. Pełny PDF umieść wyłącznie po stronie platformy jako plik produktu z kontrolą dostępu. Nie umieszczaj go w Git ani na hostingu strony.
2. Przygotuj dane sprzedawcy, kontakt oraz obowiązujące dokumenty. Opublikuj je pod adresami HTTPS.
3. W pliku [public/oferta.js](public/oferta.js) wpisz w polu `koszyk` bezpośredni adres HTTPS koszyka tego produktu. W `cenaPLN` wpisz liczbę zgodną z ceną w koszyku. W `dostawa` wpisz pełne zdanie opisujące potwierdzony sposób odbioru PDF. Uzupełnij wszystkie pozostałe pola. To publiczny plik, nigdy nie umieszczaj w nim sekretów ani linku do płatnego PDF.
4. Dopóki brakuje wymaganych pól, przyciski prowadzą do oferty lub komunikatu demonstracyjnego. Po uzupełnieniu wszystkie prowadzą bezpośrednio do koszyka. Sprawdź ręcznie poprawność adresów, dokumentów, ceny, wymaganych zgód, obsługi zamówienia i dostarczenia pliku w trybie testowym platformy. Strona sama nie przetwarza płatności ani danych klientów.

## Netlify

Połącz repozytorium z Netlify i wybierz gałąź zawierającą projekt. Pozostaw puste pole komendy budowania. Plik `netlify.toml` definiuje katalog publikacji `public` oraz nagłówki bezpieczeństwa. Sprawdź wersję demonstracyjną przed uruchomieniem sprzedaży. Po zmianach konfiguracji wdróż stronę ponownie.

## Materiały

Okładka, zdjęcia dań i fragmenty publikacji pochodzą z przekazanego e-booka. Tło stołu i trzy ilustracje przygotowano za pomocą generatora obrazów. Licencje krojów DM Sans i Fraunces oraz ikon Lucide są dołączone w katalogach fontów i grafik.
