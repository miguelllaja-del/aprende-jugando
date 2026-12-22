# Créditos

## Sonidos de animales

Grabaciones de Wikimedia Commons. Para esta app se recortaron a un solo sonido, se pasaron a mono 22 050 Hz, se normalizaron y se cambia su tono en cada tecla del juego de Música.

| Archivo en la app | Original | Autor | Licencia |
|---|---|---|---|
| `snd/gato.wav` | [Meow of a Siamese cat - freemaster2.wav](https://commons.wikimedia.org/wiki/File:Meow_of_a_Siamese_cat_-_freemaster2.wav) | freemaster2 | CC0 1.0 |
| `snd/perro.wav` | [Barking of a dog.ogg](https://commons.wikimedia.org/wiki/File:Barking_of_a_dog.ogg) | Amada44 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `snd/pato.wav` | [Anas platyrhynchos - Mallard - XC62258.ogg](https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_-_Mallard_-_XC62258.ogg) | Jonathon Jongsma | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `snd/vaca.wav` | [Mudchute cow 1.ogg](https://commons.wikimedia.org/wiki/File:Mudchute_cow_1.ogg) | Secretlondon | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `snd/pollito.wav` | [মুরগির বাচ্চার ডাক.oga](https://commons.wikimedia.org/wiki/File:%E0%A6%AE%E0%A7%81%E0%A6%B0%E0%A6%97%E0%A6%BF%E0%A6%B0_%E0%A6%AC%E0%A6%BE%E0%A6%9A%E0%A7%8D%E0%A6%9A%E0%A6%BE%E0%A6%B0_%E0%A6%A1%E0%A6%BE%E0%A6%95.oga) | Md. Tahmid Hossain | CC0 1.0 |
| `snd/oveja.wav` | [Mudchute sheep 1.ogg](https://commons.wikimedia.org/wiki/File:Mudchute_sheep_1.ogg) | Secretlondon | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

Los archivos recortados derivados de grabaciones CC BY-SA 3.0 se comparten bajo la misma licencia.

## Imágenes

Las ilustraciones de Elon y Lio son de la familia. Las escenas dibujadas del rompecabezas se generan en la app con emojis del sistema.

## Voz grabada

Las frases de `snd/voz` se generaron con [Piper](https://github.com/OHF-Voice/piper1-gpl) y la voz es_AR «daniela» (entrenada por larcanio con el conjunto de datos [OpenSLR 61](https://www.openslr.org/61/), CC BY-SA 4.0).

Si se agrega o cambia un texto que el juego dice en voz alta, hay que volver a grabar (solo se graban las frases nuevas):

    node herramientas/frases.mjs
    python herramientas/voz.py <ruta a es_AR-daniela-high.onnx>
