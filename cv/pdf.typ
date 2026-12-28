// The CV for the download. The data comes from src/cv/documents.ts.
#import "@local/swiss:0.10.1": *
#show: cv.with(data: json(bytes(sys.inputs.data)), accent: rgb("#c8442a"), tokens: json(bytes(sys.inputs.tokens)))
