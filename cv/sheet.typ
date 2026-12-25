// The shortened CV in the typst-swiss chapter. It is made from exactly the text the page shows beside it.
#import "@local/swiss:0.10.0": *
#show: cv.with(data: yaml(bytes(sys.inputs.data)), photo: path("photo.svg"), tokens: json(bytes(sys.inputs.tokens)))
