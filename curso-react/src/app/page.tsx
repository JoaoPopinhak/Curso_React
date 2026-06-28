import { Card } from "../components/Card";
import { Circlo } from "../components/Circlo";
import { GeoForm } from "../components/GeoForm";
import { Person } from "../components/Person";
import {personList} from "@/src/data/personList";

const Page = () => {
  return (
    <div>
      <h1 className="font-bold text-2xl">Olá mundo</h1>
      <h3>Algum outro texto</h3>
      
      {/**
       * Exemplo código página principal
       * <GeoForm/>

          <Person
            name="Elon Musk"
            avatar="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/The_White_House_-_54409525537_%28cropped%29.jpg/250px-The_White_House_-_54409525537_%28cropped%29.jpg"
            cargos={['CEO Tesla', 'CEO SpaceX', 'CEO X']}
           />
          <Person
            name="Mark Zuckerberg"
            avatar="https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg/960px-Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg"
            cargos={['CEO Meta']}
          />

          <Person
            name="João"
            cargos={['CEO ...']}
          />
       */}

       {/**
        * Exemplo código abaixo de como receber informação através de um 'children'
        * <Card>
            <>
              <h3 className="text-3xl text-center">Frase de efeito</h3>
              <p className="text-sm text-right">Autor desconhecido</p>
            </> 
            <Circlo/>
          </Card>
        */}

        {/**
         * Exemplo código:
         * <Card
              nome="Alguma frase top"
              autor="Algum cara"
            />
         */}

         {/**
          * Exemplo código renderizando listas
          * 
          */}
         {personList.length > 0 &&
            <ul>
              {personList.map(person => 
                <li key={person.id}>{person.nome} - {person.profissao}</li> 
              )}
          </ul>
         }

    </div>
  );
}
export default Page;