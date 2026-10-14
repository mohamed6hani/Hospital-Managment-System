import { Query, Resolver, Args, Mutation } from '@nestjs/graphql';
import axios from 'axios';
import { Field, ObjectType, InputType } from '@nestjs/graphql';

@ObjectType()
class Patient { @Field() id!:string; @Field() mrn!:string; }

@InputType()
class CreatePatientInput { @Field() mrn!:string; @Field({nullable:true}) national_id?:string; }

@Resolver()
export class GatewayResolver {
  base(path:string){ return `http://patient-service:3000${path}`; }

  @Query(()=>Patient, { nullable:true })
  async patientByMrn(@Args('mrn') mrn:string) {
    const { data } = await axios.get(this.base(`/patient/mrn/${mrn}`));
    return data;
  }

  @Mutation(()=>Patient)
  async createPatient(@Args('input') input: CreatePatientInput) {
    const { data } = await axios.post(this.base('/patient'), input);
    return data;
  }
}
