export interface CustomerDataType {
  key: string;
  code: string;
  name: string;
  companyType: 'person' | 'company';
  type: string;
  areaCode: string;
  province: {
    code: string;
    name: string;
  };
  city: {
    code: string;
    name: string;
  };
  subdistrict: string | null;
  address: string;
}

export type CustomerFormType = {
  name: string;
  identityNo: string;
  npwp: string;
  email: string;
  phone: string;
  mobilePhone: string;
  provinceCode: string;
  cityCode: string;
  address: string;
  companyType: 'person' | 'company';
};