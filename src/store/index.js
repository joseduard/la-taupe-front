import { createStore, applyMiddleware } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk from 'redux-thunk';

import reducer from '../reducers';

const store = createStore(reducer, composeWithDevTools(applyMiddleware(thunk)));
export default store;

// Mon store va me alerter dans chaque modification, ici est configure reduxdevtools
// thunk middleware qui vont permetre de ecouter le changement de store et permt de rajoutre des comportaments
// pen comme prametre le reducer et 
// Le store prens le reducer de combine reducer, alor il prends toutes les reducers

//dans le store on imoport toutes les dossier qui sont necesaire pour enregistrer les reducer, c'est dans le store qu'on va apliquer le midleware. On est mis le provider dans le router pour fournir le reducer a la aplication react.
// contient tote l'state de la aplication
// il contien le state et doit avoir un seule  store par aplication.