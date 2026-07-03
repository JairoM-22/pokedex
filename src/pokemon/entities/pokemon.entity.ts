import { Document } from "mongoose";
import { SchemaFactory, Schema, Prop} from "@nestjs/mongoose";

@Schema()
export class Pokemon extends Document{
@Prop({required:true, unique:true}) 
name!: string;

@Prop({required:true, unique:true})
no!: number;

}

export const PokemonSchema = SchemaFactory.createForClass(Pokemon);